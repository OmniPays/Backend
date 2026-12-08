import { getRouterAddress } from './getRouterAddress';
import { mainnetSoroswapContracts } from '../constants';

jest.mock('./axios', () => ({
  axiosApiBackendInstance: {
    get: jest.fn(),
  },
}));

describe('getRouterAddress', () => {
  it('returns the mainnet router address', async () => {
    await expect(getRouterAddress('MAINNET')).resolves.toBe(
      mainnetSoroswapContracts.router,
    );
  });
});
