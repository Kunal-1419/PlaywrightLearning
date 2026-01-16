import { LogLevel } from "./logger.types.ts";
import { ENV } from '../../config/env';

class Logger {

  private format(level: LogLevel, message: string) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}`;
  }

  info(message: string) {
    console.log(this.format("INFO", message));
  }

  step(message: string) {
    console.log(this.format("STEP", message));
  }

  warn(message: string) {
    console.warn(this.format("WARN", message));
  }

  error(message: string, error?: unknown) {
    console.error(this.format("ERROR", message));
    if (error) {
      console.error(error);
    }
  }

  debug(message: string) {
    if (this.isDebugEnabled()) {
      console.log(this.format("DEBUG", message));
    }
  }
  private isDebugEnabled(): boolean {
    return ENV.logLevel === "DEBUG";
  }
}

export const logger = new Logger();
