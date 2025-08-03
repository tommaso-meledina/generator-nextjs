import { PUBLIC_ENV_VARS_PREFIX } from '@/constants/AppConstants';
import Environment from '@/model/framework/Environment';
import { env } from 'process';
import { Logging } from './logging';

const LOGGER = Logging.getLogger('environment-util');

const FORCED_ENV_VALUES = {
  OTEL_SERVICE_NAME: 'OTEL_SERVICE_NAME',
  PODNAME: 'PODNAME',
  APP_LOG_LEVEL: 'APP_LOG_LEVEL',
  APP_LOG_MODE: 'APP_LOG_MODE'
};

const buildEnvironment = (): Environment => {
  const environment: Environment = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (
      env.hasOwnProperty(key) &&
      (key.startsWith(PUBLIC_ENV_VARS_PREFIX) ||
        Object.values(FORCED_ENV_VALUES).includes(key))
    ) {
      environment[key] = value!;
    }
  }

  LOGGER.trace(`Initialized environment: ${JSON.stringify(environment)}`);

  return environment;
};

export default buildEnvironment;
