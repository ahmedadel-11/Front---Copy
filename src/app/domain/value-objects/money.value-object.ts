/**
 * Money value object
 * Represents monetary amounts with proper validation and formatting
 */
export class Money {
  private readonly _amount: number;
  private readonly _currency: string;

  constructor(amount: number, currency: string = 'USD') {
    this.validateAmount(amount);
    this.validateCurrency(currency);
    
    this._amount = Math.round(amount * 100) / 100; // Round to 2 decimal places
    this._currency = currency.toUpperCase();
  }

  public get amount(): number {
    return this._amount;
  }

  public get currency(): string {
    return this._currency;
  }

  /**
   * Validates monetary amount
   */
  private validateAmount(amount: number): void {
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }

    if (!Number.isFinite(amount)) {
      throw new Error('Amount must be a finite number');
    }
  }

  /**
   * Validates currency code
   */
  private validateCurrency(currency: string): void {
    if (!currency || currency.trim().length !== 3) {
      throw new Error('Currency must be a 3-letter code');
    }
  }

  /**
   * Formats money for display
   */
  public format(locale: string = 'en-US'): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: this._currency
    }).format(this._amount);
  }

  /**
   * Adds two money amounts
   */
  public add(other: Money): Money {
    this.ensureSameCurrency(other);
    return new Money(this._amount + other._amount, this._currency);
  }

  /**
   * Subtracts two money amounts
   */
  public subtract(other: Money): Money {
    this.ensureSameCurrency(other);
    const result = this._amount - other._amount;
    if (result < 0) {
      throw new Error('Cannot subtract to negative amount');
    }
    return new Money(result, this._currency);
  }

  /**
   * Multiplies money by a factor
   */
  public multiply(factor: number): Money {
    if (factor < 0) {
      throw new Error('Cannot multiply by negative factor');
    }
    return new Money(this._amount * factor, this._currency);
  }

  /**
   * Checks if amount is greater than another
   */
  public isGreaterThan(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this._amount > other._amount;
  }

  /**
   * Checks if amount is less than another
   */
  public isLessThan(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this._amount < other._amount;
  }

  /**
   * Checks if amounts are equal
   */
  public equals(other: Money): boolean {
    return this._amount === other._amount && this._currency === other._currency;
  }

  /**
   * Ensures currencies match for operations
   */
  private ensureSameCurrency(other: Money): void {
    if (this._currency !== other._currency) {
      throw new Error(`Currency mismatch: ${this._currency} vs ${other._currency}`);
    }
  }

  /**
   * Creates Money from number
   */
  public static fromNumber(amount: number, currency: string = 'USD'): Money {
    return new Money(amount, currency);
  }

  /**
   * Creates zero money amount
   */
  public static zero(currency: string = 'USD'): Money {
    return new Money(0, currency);
  }

  /**
   * Converts to plain object
   */
  public toPlainObject(): { amount: number; currency: string } {
    return {
      amount: this._amount,
      currency: this._currency
    };
  }
}