export class RandomUtils {

  /** Numeric string with exact length */
  static getRandomNumber(length = 6): string {
    const min = Math.pow(10, length - 1);
    const max = Math.pow(10, length) - 1;
    return Math.floor(Math.random() * (max - min + 1) + min).toString();
  }

  /** Mobile number with configurable prefix */
  static getRandomMobile(prefix = '787'): string {
    return `${prefix}${this.getRandomNumber(7)}`;
  }

  /** Unique email using timestamp (safe for re-runs) */
  static getRandomEmail(domain = 'test.com'): string {
    return `user_${Date.now()}_${this.getRandomNumber(3)}@${domain}`;
  }

  /** Alphanumeric string */
  static getRandomAlphanumericString(length = 8): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%!';
    return Array.from({ length }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('');
  }

    /** Complete string */
  static getRandomString(length = 8): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    return Array.from({ length }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('');
  }

  /** Strong password (UI + API safe) */
  static getStrongPassword(length = 12): string {
    return this.getRandomAlphanumericString(length);
  }

  /** Random boolean */
  static getRandomBoolean(): boolean {
    return Math.random() < 0.5;
  }

  /** Random item from array */
  static getRandomFromArray<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
  }

  /** Random date between two dates */
  static getRandomDate(start: Date, end: Date): string {
    const date = new Date(
      start.getTime() +
        Math.random() * (end.getTime() - start.getTime())
    );
    return date.toISOString().split('T')[0];
  }

  /** Random UUID (no external lib) */
  static getUUID(): string {
    return crypto.randomUUID();
  }

  /** Random name (useful for forms) */
  static getRandomName(prefix = 'Test'): string {
    return `${prefix}_${this.getRandomString(6)}`;
  }

  /** Random OTP (numeric) */
  static getOTP(length = 6): string {
    return this.getRandomNumber(length);
  }
}
