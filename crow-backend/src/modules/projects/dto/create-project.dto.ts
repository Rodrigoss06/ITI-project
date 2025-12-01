import { IsString, IsNumber, Min, Max } from 'class-validator';

export class CreateProjectDto {
  @IsString() title: string;
  @IsString() description: string;
  @IsNumber() @Min(1000) goalAmount: number;
  @IsNumber() @Min(0) roi: number;
  @IsString() location: string;
}
