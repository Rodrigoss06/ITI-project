// src/modules/payments/payments.controller.ts
import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  /**
   * Inicia un pago para una inversión.
   * Ej: el frontend llama esto antes de redirigir a la pasarela.
   */
  @Post()
  create(@Body() dto: CreatePaymentDto) {
    return this.paymentsService.create(dto);
  }

  /**
   * Endpoint para verificar/confirmar pago.
   * Puede usarse como webhook de la pasarela o como confirmación manual.
   */
  @Post('verify')
  verify(@Body() dto: VerifyPaymentDto) {
    return this.paymentsService.verify(dto);
  }

  /**
   * Lista de pagos (puedes añadir auth/roles para admin).
   */
  @Get()
  findAll(@Query('status') status?: string) {
    if (status === 'confirmed') {
      return this.paymentsService.findPayouts();
    }
    return this.paymentsService.findAll();
  }

  /**
   * Detalle de un pago.
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(+id);
  }
}
