import { IsInt, IsString, IsIn } from 'class-validator';

export class VerifyPaymentDto {
  @IsInt()
  investmentId: number;

  @IsString()
  externalRef: string; // id de la pasarela de pago

  @IsString()
  @IsIn(['confirmed', 'failed'])
  status: 'confirmed' | 'failed';
}
