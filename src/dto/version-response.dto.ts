import { ApiProperty } from '@nestjs/swagger';

export class VersionResponseDto {
  @ApiProperty({ example: 'omnipays-backend' })
  name: string;

  @ApiProperty({ example: '0.0.1' })
  version: string;

  @ApiProperty({ type: [String], example: ['MAINNET', 'TESTNET'] })
  networkSupport: string[];
}
