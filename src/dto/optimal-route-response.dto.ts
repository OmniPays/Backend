import { ApiProperty } from '@nestjs/swagger';

export class OptimalRouteResponseDto {
  @ApiProperty()
  tokenIn: string;

  @ApiProperty()
  tokenOut: string;

  @ApiProperty({ type: [String] })
  path: string[];
}
