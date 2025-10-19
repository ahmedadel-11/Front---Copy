/**
 * Email value object
 * Represents and validates email addresses
 */
export class Email {
  private readonly _value: string;

  constructor(email: string) {
    this.validate(email);
    this._value = email.toLowerCase().trim();
  }

  public get value(): string {
    return this._value;
  }

  public get domain(): string {
    return this._value.split('@')[1];
  }

  public get localPart(): string {
    return this._value.split('@')[0];
  }

  /**
   * Validates email format and business rules
   */
  private validate(email: string): void {
    if (!email || email.trim().length === 0) {
      throw new Error('Email is required');
    }

    const trimmedEmail = email.trim();

    // Basic format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      throw new Error('Invalid email format');
    }

    // Length validation
    if (trimmedEmail.length > 254) {
      throw new Error('Email address is too long (max 254 characters)');
    }

    // Local part validation
    const localPart = trimmedEmail.split('@')[0];
    if (localPart.length > 64) {
      throw new Error('Email local part is too long (max 64 characters)');
    }

    // Domain validation
    const domain = trimmedEmail.split('@')[1];
    if (domain.length > 253) {
      throw new Error('Email domain is too long (max 253 characters)');
    }

    // Check for consecutive dots
    if (trimmedEmail.includes('..')) {
      throw new Error('Email cannot contain consecutive dots');
    }

    // Check for valid characters
    const validCharsRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!validCharsRegex.test(trimmedEmail)) {
      throw new Error('Email contains invalid characters');
    }
  }

  /**
   * Checks if email belongs to a specific domain
   */
  public belongsToDomain(domain: string): boolean {
    return this.domain.toLowerCase() === domain.toLowerCase();
  }

  /**
   * Gets masked email for display (e.g., j***@example.com)
   */
  public getMasked(): string {
    const localPart = this.localPart;
    const maskedLocal = localPart.length > 2 
      ? localPart[0] + '*'.repeat(localPart.length - 2) + localPart[localPart.length - 1]
      : localPart[0] + '*';
    
    return `${maskedLocal}@${this.domain}`;
  }

  /**
   * Checks equality with another email
   */
  public equals(other: Email): boolean {
    return this._value === other._value;
  }

  /**
   * Returns string representation
   */
  public toString(): string {
    return this._value;
  }

  /**
   * Creates Email from string
   */
  public static fromString(email: string): Email {
    return new Email(email);
  }

  /**
   * Validates email without creating instance
   */
  public static isValid(email: string): boolean {
    try {
      new Email(email);
      return true;
    } catch {
      return false;
    }
  }
}