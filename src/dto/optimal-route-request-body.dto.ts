import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class OptimalRouteRequestBodyDto {
  @ApiProperty({ description: 'Input token contract address' })
  @IsString()
  @IsNotEmpty()
  tokenIn: string;

  @ApiProperty({ description: 'Output token contract address' })
  @IsString()
  @IsNotEmpty()
  tokenOut: string;
}
