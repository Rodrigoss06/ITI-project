import { IsInt, IsNumber, Min } from 'class-validator';

export class CreatePaymentDto {
  @IsInt()
  investmentId: number;

  @IsNumber()
  @Min(1)
  amount: number;
}
