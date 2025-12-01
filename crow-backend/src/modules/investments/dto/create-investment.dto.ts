import { IsInt, IsNumber, Min } from 'class-validator';

export class CreateInvestmentDto {
  @IsInt()
  userId: number;

  @IsInt()
  projectId: number;

  @IsNumber()
  @Min(1)
  amount: number;
}
