export class DateUtils {

  /**
   * Returns today's date in YYYY-MM-DD format
   * Useful for UI date inputs & API payloads
   */
  static today(): string {
    return new Date().toISOString().split('T')[0];
  }

  /**
   * Adds days to today's date and returns YYYY-MM-DD
   * @param days - number of days to add (can be negative)
   */
  static addDays(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  }

  /**
   * Returns current timestamp in milliseconds
   * Useful for unique test data & logs
   */
  static getTimestamp(): number {
    return Date.now();
  }

  /**
   * Returns date in YYYY-MM-DD format from Date object
   */
  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  /**
   * Converts date string to Date object
   * @param dateString - YYYY-MM-DD
   */
  static parseDate(dateString: string): Date {
    return new Date(`${dateString}T00:00:00`);
  }

  /**
   * Returns difference between two dates in days
   * @param startDate - YYYY-MM-DD
   * @param endDate - YYYY-MM-DD
   */
  static getDateDifferenceInDays(
    startDate: string,
    endDate: string
  ): number {
    const start = this.parseDate(startDate);
    const end = this.parseDate(endDate);
    const diff = end.getTime() - start.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  /**
   * Verifies if a date is today
   * Useful for UI validations
   */
  static isToday(dateString: string): boolean {
    return dateString === this.today();
  }

  /**
   * Verifies if date is in the past
   */
  static isPastDate(dateString: string): boolean {
    const inputDate = this.parseDate(dateString);
    const today = this.parseDate(this.today());
    return inputDate < today;
  }

  /**
   * Verifies if date is in the future
   */
  static isFutureDate(dateString: string): boolean {
    const inputDate = this.parseDate(dateString);
    const today = this.parseDate(this.today());
    return inputDate > today;
  }

  /**
   * Verifies if date is within a range (inclusive)
   */
  static isDateInRange(
    date: string,
    startDate: string,
    endDate: string
  ): boolean {
    const target = this.parseDate(date).getTime();
    const start = this.parseDate(startDate).getTime();
    const end = this.parseDate(endDate).getTime();
    return target >= start && target <= end;
  }

  /**
   * Returns start of the day (00:00:00)
   */
  static startOfDay(date: string): Date {
    return new Date(`${date}T00:00:00`);
  }

  /**
   * Returns end of the day (23:59:59)
   */
  static endOfDay(date: string): Date {
    return new Date(`${date}T23:59:59`);
  }

  /**
   * Adds months to a date
   */
  static addMonths(date: string, months: number): string {
    const d = this.parseDate(date);
    d.setMonth(d.getMonth() + months);
    return this.formatDate(d);
  }

  /**
   * Adds years to a date
   */
  static addYears(date: string, years: number): string {
    const d = this.parseDate(date);
    d.setFullYear(d.getFullYear() + years);
    return this.formatDate(d);
  }
}
