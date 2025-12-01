// src/modules/auth/auth.service.ts
import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from 'src/modules/users/users.service';
import { RedisService } from 'src/database/redis/redis.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ConfigService } from '@nestjs/config';
import { Role } from '@prisma/client';
@Injectable()
export class AuthService {
  private readonly refreshTtlSeconds: number;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
  ) {
    this.refreshTtlSeconds =
      Number(this.config.get<string>('JWT_REFRESH_EXPIRES_IN_SECONDS')) || 60 * 60 * 24 * 7; // 7 días por defecto
  }

  /** Registro: crea el usuario y devuelve tokens */
  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new BadRequestException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({
      email: dto.email,
      name: dto.name,
      password: hashedPassword,
    });

const tokens = await this.generateAndStoreTokens(user.id, user.email, user.role);
    return { user: { id: user.id, email: user.email, name: user.name }, ...tokens };
  }

  /** Validar credenciales (login) */
  private async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  /** Login: valida, genera tokens y guarda el refresh en Redis (whitelist) */
  async login(dto: LoginDto) {
    const user = await this.validateUser(dto.email, dto.password);
const tokens = await this.generateAndStoreTokens(user.id, user.email, user.role);
    return { user: { id: user.id, email: user.email, name: user.name }, ...tokens };
  }

  /** Refresh: valida refreshToken, genera nuevos tokens y rota el refresh */
  async refresh(dto: RefreshTokenDto) {
    const { refreshToken } = dto;
    let payload: any;
    try {
      payload = this.jwtService.verify(refreshToken, {
        secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const userId = payload.sub;

    // Verificar whitelist en Redis
    const redisKey = this.getRefreshRedisKey(userId, payload.jti);
    const stored = await this.redisService.get<string>(redisKey);
    if (!stored || stored !== refreshToken) {
      throw new UnauthorizedException('Refresh token not found or rotated');
    }

    // Generar nuevos tokens y rotar refresh
const tokens = await this.generateAndStoreTokens(userId, payload.email, payload.role);
    // Eliminar refresh anterior (revolving refresh)
    await this.redisService.del(redisKey);

    return tokens;
  }

  /** Cerrar sesión: invalida todos los refresh tokens del usuario (simplificado) */
  async logout(userId: number) {
    // Si usas jti por token, podrías guardar una lista de keys y limpiarlas.
    // Aquí ejemplo simplificado: patrón de prefijo.
    const pattern = `auth:refresh:${userId}:*`;
    // Si tu RedisService no soporta scan, esto lo puedes manejar en otro servicio.
    // Por ahora asumimos un método reset/por patrón o lo dejas como TODO.
    // await this.redisService.deleteByPattern(pattern);
    return { success: true };
  }

  /** Helpers privados */

  private async generateAndStoreTokens(userId: number, email: string, role: Role) {
  const accessPayload = { sub: userId, email, role };
  const accessToken = await this.jwtService.signAsync(accessPayload);

  const jti = `${userId}-${Date.now()}`;
  const refreshPayload = { sub: userId, email, role, jti };
  const refreshToken = await this.jwtService.signAsync(refreshPayload, {
    secret: this.config.get<string>('JWT_REFRESH_SECRET'),
    expiresIn: this.config.get<number>('JWT_REFRESH_EXPIRES_IN') ?? 60 * 60 * 24 * 7, // 7 días
  });

  const redisKey = this.getRefreshRedisKey(userId, jti);
  await this.redisService.set(redisKey, refreshToken, this.refreshTtlSeconds);

  return { accessToken, refreshToken };
}


  private getRefreshRedisKey(userId: number, jti: string) {
    return `auth:refresh:${userId}:${jti}`;
  }
}
