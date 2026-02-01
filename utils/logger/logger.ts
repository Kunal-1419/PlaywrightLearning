import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { LogLevel } from './logger.types.ts';
import { ENV } from '../../utils/env/env.ts';
import { RUN_ID } from './run-id.ts';

class Logger {
  private logDir = path.resolve('playwright-report/custom-logs');
  private logFilePath = path.join(this.logDir, `run-${RUN_ID}.log`);
  private isFileLoggingEnabled = ENV.logToFile;

  constructor() {
    if (this.isFileLoggingEnabled && !fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  private writeToFile(message: string) {
    if (!this.isFileLoggingEnabled) return;
    fs.appendFileSync(this.logFilePath, message + '\n');
  }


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
    this.writeToFile(log);
  }

  step(message: string) {
    const log = this.format('STEP', message);
    console.log(this.colorize('STEP', log));
    this.writeToFile(log);
  }

  warn(message: string) {
    const log = this.format('WARN', message);
    console.warn(this.colorize('WARN', log));
    this.writeToFile(log);
  }

  error(message: string, error?: unknown) {
    const log = this.format('ERROR', message);
    console.error(this.colorize('ERROR', log));
    this.writeToFile(log);
    if (error) {
      const errMsg = error instanceof Error ? error.stack || error.message : String(error);
      console.error(error);
      this.writeToFile(errMsg);
    }
  }

  debug(message: string) {
    if (this.isDebugEnabled()) {
      const log = this.format('DEBUG', message);
      console.log(this.colorize('DEBUG', log));
      this.writeToFile(log);
    }
  }

  private isDebugEnabled(): boolean {
    return ENV.logLevel === 'DEBUG';
  }
}

export const logger = new Logger();
