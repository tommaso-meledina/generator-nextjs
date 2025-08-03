import Locales from '@/constants/Locales';
import useEnvironmentStore from '@/store/environmentStore';
import { DateTimeFormatOptions } from 'next-intl';

enum LogLevel {
  ALL = 'ALL',
  TRACE = 'TRACE',
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  NONE = 'NONE'
}

enum LogMode {
  PLAIN = 'PLAIN',
  JSON = 'JSON'
}

const getCurrentLogLevel: () => string = () => {
  const { getState } = useEnvironmentStore;

  return (
    process.env.APP_LOG_LEVEL ??
    (getState().environment.APP_LOG_LEVEL as string | undefined) ??
    LogLevel.ERROR
  );
};

const getCurrentLogMode: () => string = () => {
  const { getState } = useEnvironmentStore;

  return (
    process.env.APP_LOG_MODE ??
    (getState().environment.APP_LOG_MODE as string | undefined) ??
    LogMode.PLAIN
  );
};

const DATE_STRING_OPTIONS: DateTimeFormatOptions = {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric'
};

class Logger {
  private readonly name: string;

  constructor(name: string) {
    this.name = name;
  }

  private buildLogMessage(levelName: string, message: string) {
    const logDateTime = new Date().toLocaleTimeString(
      Locales.DEFAULT,
      DATE_STRING_OPTIONS
    );

    return getCurrentLogMode() === LogMode.PLAIN
      ? `${logDateTime} [${this.name}] [${getCurrentLogLevel()}:${levelName}] - ${message}`
      : JSON.stringify({
          datetime: logDateTime,
          context: this.name,
          level: levelName,
          message: message
        });
  }

  trace(message: string) {
    const logLevel = getCurrentLogLevel();

    if (
      [LogLevel.ALL, LogLevel.TRACE]
        .map((logLevel) => logLevel.toLowerCase())
        .includes(logLevel.toLowerCase())
    ) {
      console.debug(this.buildLogMessage(LogLevel.TRACE, message));
    }
  }

  debug(message: string) {
    const logLevel = getCurrentLogLevel();

    if (
      [LogLevel.ALL, LogLevel.TRACE, LogLevel.DEBUG]
        .map((logLevel) => logLevel.toLowerCase())
        .includes(logLevel.toLowerCase())
    ) {
      console.debug(this.buildLogMessage(LogLevel.DEBUG, message));
    }
  }

  info(message: string) {
    const logLevel = getCurrentLogLevel();

    if (
      [LogLevel.ALL, LogLevel.DEBUG, LogLevel.INFO]
        .map((logLevel) => logLevel.toLowerCase())
        .includes(logLevel.toLowerCase())
    ) {
      console.info(this.buildLogMessage(LogLevel.INFO, message));
    }
  }

  warn(message: string) {
    const logLevel = getCurrentLogLevel();

    if (
      [LogLevel.ALL, LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN]
        .map((logLevel) => logLevel.toLowerCase())
        .includes(logLevel.toLowerCase())
    ) {
      console.warn(this.buildLogMessage(LogLevel.WARN, message));
    }
  }

  error(message: string) {
    const logLevel = getCurrentLogLevel();

    if (logLevel.toLowerCase() !== LogLevel.NONE) {
      console.error(this.buildLogMessage(LogLevel.ERROR, message));
    }
  }
}

export const Logging = {
  getLogger: (name: string) => {
    return new Logger(name);
  }
};
