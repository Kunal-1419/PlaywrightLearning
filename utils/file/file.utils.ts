import fs from 'fs';
import path from 'path';
import { logger } from '../logger/logger';

export class FileUtils {

  /**
   * Ensures directory exists (creates recursively if missing)
   */
  static ensureDir(dirPath: string): void {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      logger.debug(`Directory created: ${dirPath}`);
    }
  }

  /**
   * Writes content to a file (overwrites if exists)
   */
  static writeFile(
    filePath: string,
    content: string,
    encoding: BufferEncoding = 'utf-8'
  ): void {
    try {
      this.ensureDir(path.dirname(filePath));
      fs.writeFileSync(filePath, content, { encoding });
      logger.info(`File written: ${filePath}`);
    } catch (error) {
      logger.error(`Failed to write file: ${filePath}`, error);
      throw error;
    }
  }

  /**
   * Appends content to a file (creates file if missing)
   * Very useful for logs
   */
  static appendFile(
    filePath: string,
    content: string,
    encoding: BufferEncoding = 'utf-8'
  ): void {
    try {
      this.ensureDir(path.dirname(filePath));
      fs.appendFileSync(filePath, content, { encoding });
      logger.debug(`Content appended to file: ${filePath}`);
    } catch (error) {
      logger.error(`Failed to append file: ${filePath}`, error);
      throw error;
    }
  }

  /**
   * Reads file content safely
   */
  static readFile(
    filePath: string,
    encoding: BufferEncoding = 'utf-8'
  ): string {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File does not exist: ${filePath}`);
    }
    return fs.readFileSync(filePath, encoding);
  }

  /**
   * Checks whether a file exists
   */
  static exists(filePath: string): boolean {
    return fs.existsSync(filePath);
  }

  /**
   * Deletes a file safely
   */
  static deleteFile(filePath: string): void {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      logger.warn(`File deleted: ${filePath}`);
    }
  }

  /**
   * Clears a directory (used in test cleanup)
   */
  static clearDirectory(dirPath: string): void {
    if (!fs.existsSync(dirPath)) return;

    for (const file of fs.readdirSync(dirPath)) {
      const fullPath = path.join(dirPath, file);
      fs.rmSync(fullPath, { recursive: true, force: true });
    }

    logger.warn(`Directory cleared: ${dirPath}`);
  }

  /**
   * Returns file size in KB
   */
  static getFileSizeKB(filePath: string): number {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File does not exist: ${filePath}`);
    }
    const stats = fs.statSync(filePath);
    return +(stats.size / 1024).toFixed(2);
  }
}
