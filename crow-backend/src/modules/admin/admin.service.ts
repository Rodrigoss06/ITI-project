import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditLog, AuditLogDocument } from '../../database/mongo/schemas/audit-log.schema';
import { Role } from 'src/common/enums/role.enum';

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    @InjectModel(AuditLog.name)
    private readonly auditLogModel: Model<AuditLogDocument>,
  ) {}

  // Métricas generales de la plataforma
  async getOverview() {
    const [usersCount, projectsCount, investmentsCount, paymentsCount] =
      await Promise.all([
        this.prisma.user.count(),
        this.prisma.project.count(),
        this.prisma.investment.count(),
        this.prisma.payment.count(),
      ]);

    const projectsByStatus = await this.prisma.project.groupBy({
      by: ['status'],
      _count: { _all: true },
    });

    const paymentsByStatus = await this.prisma.payment.groupBy({
      by: ['status'],
      _count: { _all: true },
    });

    return {
      usersCount,
      projectsCount,
      investmentsCount,
      paymentsCount,
      projectsByStatus,
      paymentsByStatus,
    };
  }

  // Lista de usuarios con rol (para gestión)
  async getUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Cambiar rol de un usuario (ej: USER -> ADMIN)
  async updateUserRole(userId: number, role: Role) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { role },
    });
  }

  // Logs de auditoría con filtros simples
  async getAuditLogs(limit = 50, userId?: number, action?: string) {
    const query: any = {};
    if (userId) query.userId = userId;
    if (action) query.action = action;

    return this.auditLogModel
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();
  }

  // Helper para registrar acciones (puedes llamarlo desde otros módulos)
  async logAction(params: {
    action: string;
    userId: number;
    ip?: string;
    metadata?: Record<string, any>;
  }) {
    const { action, userId, ip, metadata } = params;
    return this.auditLogModel.create({
      action,
      userId,
      ip,
      metadata,
    });
  }
}
