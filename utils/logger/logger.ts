import chalk from 'chalk';
import { LogLevel } from './logger.types.ts';
import { ENV } from '../../utils/env/env.ts';

class Logger {

  private format(level: LogLevel, message: string) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}`;
  }

  private colorize(level: LogLevel, message: string): string {
    switch (level) {
      case 'INFO':
        return chalk.green(message);
      case 'STEP':
        return chalk.blue(message);
      case 'WARN':
        return chalk.yellow(message);
      case 'ERROR':
        return chalk.red(message);
      case 'DEBUG':
        return chalk.gray(message);
      default:
        return message;
    }
  }

  info(message: string) {
    const log = this.format('INFO', message);
    console.log(this.colorize('INFO', log));
  }

  step(message: string) {
    const log = this.format('STEP', message);
    console.log(this.colorize('STEP', log));
  }

  warn(message: string) {
    const log = this.format('WARN', message);
    console.warn(this.colorize('WARN', log));
  }

  error(message: string, error?: unknown) {
    const log = this.format('ERROR', message);
    console.error(this.colorize('ERROR', log));
    if (error) {
      console.error(error);
    }
  }

  debug(message: string) {
    if (this.isDebugEnabled()) {
      const log = this.format('DEBUG', message);
      console.log(this.colorize('DEBUG', log));
    }
  }

  private isDebugEnabled(): boolean {
    return ENV.logLevel === 'DEBUG';
  }
}

export const logger = new Logger();
