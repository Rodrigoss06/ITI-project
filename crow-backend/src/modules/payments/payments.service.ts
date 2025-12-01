import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { RedisService } from 'src/database/redis/redis.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /**
   * Inicia un pago para una inversión (estado pending).
   * Si ya existe un Payment para esa inversión, lo reutiliza o lanza error.
   */
  async create(dto: CreatePaymentDto) {
    const { investmentId, amount } = dto;

    const investment = await this.prisma.investment.findUnique({
      where: { id: investmentId },
    });
    if (!investment) {
      throw new NotFoundException(`Investment ${investmentId} not found`);
    }

    // Validar que el monto coincida (opcional)
    if (investment.amount !== amount) {
      throw new BadRequestException('Amount does not match investment amount');
    }

    // Si ya existe payment para esa investment (por el @unique), decidir qué hacer:
    const existingPayment = await this.prisma.payment.findUnique({
      where: { investmentId },
    });

    if (existingPayment) {
      // Opciones:
      // - devolver el mismo payment si sigue pending
      // - lanzar error si ya está confirmado/fallido
      if (existingPayment.status === 'pending') {
        return existingPayment;
      }
      throw new BadRequestException('Payment already processed for this investment');
    }

    return this.prisma.payment.create({
      data: {
        investmentId,
        amount,
        status: 'pending',
      },
    });
  }

  /**
   * Verifica / actualiza el estado de un pago
   * Usa Redis para evitar procesar el mismo pago dos veces (idempotencia simple).
   */
  async verify(dto: VerifyPaymentDto) {
    const { investmentId, status, externalRef } = dto;

    const lockKey = `payment:verify:${investmentId}`;
    const lock = await this.redis.get(lockKey);
    if (lock) {
      // Ya se está procesando o se procesó hace poco
      throw new BadRequestException('Payment verification already in progress or processed');
    }

    // Crear un lock con TTL corto (por ejemplo 30 segundos)
    await this.redis.set(lockKey, '1', 30);

    try {
      const payment = await this.prisma.payment.findUnique({
        where: { investmentId },
      });

      if (!payment) {
        throw new NotFoundException(`Payment for investment ${investmentId} not found`);
      }

      if (payment.status === 'confirmed') {
        // Idempotencia: si ya estaba confirmado, devolvemos sin cambios
        return payment;
      }

      // Aquí podrías guardar externalRef en otra tabla o columna si la añades
      const updated = await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          status,
          // externalRef: externalRef, // si agregas el campo en el schema
        },
      });

      // Si status === confirmed, podrías disparar aquí:
      // - notificaciones
      // - creación de registros de movimiento contable
      // - logs en Mongo, etc.

      return updated;
    } finally {
      // Liberar lock
      await this.redis.del(lockKey);
    }
  }

  async findAll() {
    return this.prisma.payment.findMany({
      include: {
        investment: {
          include: {
            user: true,
            project: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: {
        investment: {
          include: {
            user: true,
            project: true,
          },
        },
      },
    });
    if (!payment) {
      throw new NotFoundException(`Payment ${id} not found`);
    }
    return payment;
  }

  /**
   * Payouts: pagos "completados" o confirmados.
   * Aquí tomamos todos los Payment con status 'confirmed'.
   */
  async findPayouts() {
    return this.prisma.payment.findMany({
      where: { status: 'confirmed' },
      include: {
        investment: {
          include: {
            user: true,
            project: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
