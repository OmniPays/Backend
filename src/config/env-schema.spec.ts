import { envSchema } from './env-schema';

describe('envSchema', () => {
  const base = {
    API_KEY: 'test-key',
    POSTGRES_URL: 'postgresql://postgres:postgres@localhost:5432/db',
    BACKEND_URL: 'https://api.example.com',
    REDIS_HOST: 'localhost',
    MERCURY_TESTNET_BACKEND_ENDPOINT: 'https://example.com/testnet/backend',
    MERCURY_TESTNET_GRAPHQL_ENDPOINT: 'https://example.com/testnet/graphql',
    MERCURY_BACKEND_ENDPOINT: 'https://example.com/mainnet/backend',
    MERCURY_GRAPHQL_ENDPOINT: 'https://example.com/mainnet/graphql',
    MERCURY_EMAIL: 'ci@example.com',
    MERCURY_PASSWORD: 'secret',
  };

  it('accepts a valid config', () => {
    const { error, value } = envSchema.validate(base);
    expect(error).toBeUndefined();
    expect(value.PORT).toBe(4000);
    expect(value.NODE_ENV).toBe('development');
  });

  it('rejects missing api key', () => {
    const { API_KEY, ...rest } = base;
    const { error } = envSchema.validate(rest);
    expect(error).toBeDefined();
  });
});
