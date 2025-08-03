import buildEnvironment from '@/util/environment-util'; // Update path if needed
import { PUBLIC_ENV_VARS_PREFIX } from '@/constants/AppConstants';

jest.mock('@/constants/AppConstants', () => ({
  PUBLIC_ENV_VARS_PREFIX: 'PUBLIC_'
}));

describe('buildEnvironment', () => {
  const originalEnv = process.env;

  afterEach(() => {
    // Restore original process.env after each test
    process.env = originalEnv;
  });

  it('should return an empty object if no environment variables match the prefix', () => {
    process.env = {
      NODE_ENV: 'test',
      SOME_OTHER_VAR: 'value'
    };

    expect(buildEnvironment()).toEqual({});
  });

  it('should include environment variables that match the prefix', () => {
    process.env = {
      NODE_ENV: 'test',
      [`${PUBLIC_ENV_VARS_PREFIX}API_URL`]: 'https://api.example.com',
      [`${PUBLIC_ENV_VARS_PREFIX}API_KEY`]: '12345',
      SOME_OTHER_VAR: 'value'
    };

    expect(buildEnvironment()).toEqual({
      [`${PUBLIC_ENV_VARS_PREFIX}API_URL`]: 'https://api.example.com',
      [`${PUBLIC_ENV_VARS_PREFIX}API_KEY`]: '12345'
    });
  });

  it('should ignore non-prefixed environment variables even if they exist', () => {
    process.env = {
      NODE_ENV: 'test',
      SOME_OTHER_VAR: 'value'
    };

    expect(buildEnvironment()).toEqual({});
  });

  it('should handle cases where process.env contains undefined values', () => {
    process.env = {
      NODE_ENV: 'test',
      [`${PUBLIC_ENV_VARS_PREFIX}API_URL`]: undefined,
      [`${PUBLIC_ENV_VARS_PREFIX}API_KEY`]: undefined,
      [`${PUBLIC_ENV_VARS_PREFIX}OTHER_VAR`]: 'value'
    };

    expect(buildEnvironment()).toEqual({
      [`${PUBLIC_ENV_VARS_PREFIX}OTHER_VAR`]: 'value' // Only valid string values are included
    });
  });

  it('should handle an empty process.env gracefully', () => {
    process.env = {
      NODE_ENV: 'test'
    };

    expect(buildEnvironment()).toEqual({});
  });

  it('should handle cases where all matching variables have valid string values', () => {
    process.env = {
      NODE_ENV: 'test',
      [`${PUBLIC_ENV_VARS_PREFIX}VAR_ONE`]: 'value1',
      [`${PUBLIC_ENV_VARS_PREFIX}VAR_TWO`]: 'value2',
      OTHER_VAR: 'should be ignored'
    };

    expect(buildEnvironment()).toEqual({
      [`${PUBLIC_ENV_VARS_PREFIX}VAR_ONE`]: 'value1',
      [`${PUBLIC_ENV_VARS_PREFIX}VAR_TWO`]: 'value2'
    });
  });
});
