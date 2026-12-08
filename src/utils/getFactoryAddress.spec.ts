import { Network } from '@prisma/client';
import { getFactoryAddress } from './getFactoryAddress';
import {
  mainnetSoroswapContracts,
  testnetSoroswapContracts,
} from '../constants';

describe('getFactoryAddress', () => {
  it('returns the testnet factory address', () => {
    expect(getFactoryAddress(Network.TESTNET)).toBe(
      testnetSoroswapContracts.factory,
    );
  });

  it('returns the mainnet factory address', () => {
    expect(getFactoryAddress(Network.MAINNET)).toBe(
      mainnetSoroswapContracts.factory,
    );
  });
});
