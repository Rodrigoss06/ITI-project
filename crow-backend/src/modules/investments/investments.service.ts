import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';

@Injectable()
export class InvestmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateInvestmentDto) {
    const { userId, projectId, amount } = dto;

    // Validaciones básicas antes de la transacción
    const [user, project] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId } }),
      this.prisma.project.findUnique({ where: { id: projectId } }),
    ]);

    if (!user) throw new NotFoundException(`User ${userId} not found`);
    if (!project) throw new NotFoundException(`Project ${projectId} not found`);
    if (project.status !== 'active' && project.status !== 'funding') {
      throw new BadRequestException('Project is not open for investments');
    }

    // Transacción atómica: Investment + Project.raisedAmount + Payment (pending)
    const result = await this.prisma.$transaction(async (tx) => {
      // 1. Crear Investment
      const investment = await tx.investment.create({
        data: {
          userId,
          projectId,
          amount,
        },
      });

      // 2. Actualizar monto recaudado del Project
      await tx.project.update({
        where: { id: projectId },
        data: {
          raisedAmount: {
            increment: amount,
          },
        },
      });

      // 3. Crear Payment "pending" vinculado a la inversión
      const payment = await tx.payment.create({
        data: {
          investmentId: investment.id,
          amount: amount,
          status: 'pending',
        },
      });

      return { investment, payment };
    });

    return result;
  }

  async findAll() {
    return this.prisma.investment.findMany({
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
        project: {
          select: { id: true, title: true, roi: true, location: true },
        },
        payment: true,
      },
    });
  }

  async findOne(id: number) {
    const investment = await this.prisma.investment.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, email: true, name: true },
        },
        project: {
          select: { id: true, title: true, roi: true, location: true },
        },
        payment: true,
      },
    });

    if (!investment) throw new NotFoundException(`Investment ${id} not found`);
    return investment;
  }

  async findByUser(userId: number) {
    return this.prisma.investment.findMany({
      where: { userId },
      include: {
        project: true,
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByProject(projectId: number) {
    return this.prisma.investment.findMany({
      where: { projectId },
      include: {
        user: true,
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Normalmente no se actualizan inversiones, pero dejamos el método
  async update(id: number, dto: UpdateInvestmentDto) {
    await this.findOne(id); // lanza error si no existe
    return this.prisma.investment.update({
      where: { id },
      data: dto,
    });
  }

  // Eliminar inversión es delicado (tema legal), esto es solo técnico
  async remove(id: number) {
    await this.findOne(id);
    // Podrías también ajustar raisedAmount y eliminar Payment ligado
    return this.prisma.$transaction(async (tx) => {
      const payment = await tx.payment.findUnique({
        where: { investmentId: id },
      });

      if (payment) {
        await tx.payment.delete({ where: { id: payment.id } });
      }

      const investment = await tx.investment.delete({ where: { id } });

      // Ajustar raisedAmount del proyecto
      await tx.project.update({
        where: { id: investment.projectId },
        data: {
          raisedAmount: {
            decrement: investment.amount,
          },
        },
      });

      return investment;
    });
  }
}
