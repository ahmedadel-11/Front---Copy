/**
 * Validation utility functions
 * Centralized validation logic following DRY principle
 */
export class ValidationUtils {

  /**
   * Validates email format
   */
  static isValidEmail(email: string): boolean {
    if (!email || typeof email !== 'string') {
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  }

  /**
   * Validates required string field
   */
  static isValidRequired(value: any): boolean {
    return value !== null && value !== undefined && 
           typeof value === 'string' && value.trim().length > 0;
  }

  /**
   * Validates string length
   */
  static isValidLength(value: string, min: number, max?: number): boolean {
    if (!value || typeof value !== 'string') {
      return false;
    }
    
    const length = value.trim().length;
    if (length < min) {
      return false;
    }
    
    if (max !== undefined && length > max) {
      return false;
    }
    
    return true;
  }

  /**
   * Validates numeric value
   */
  static isValidNumber(value: any, min?: number, max?: number): boolean {
    const num = Number(value);
    
    if (isNaN(num) || !isFinite(num)) {
      return false;
    }
    
    if (min !== undefined && num < min) {
      return false;
    }
    
    if (max !== undefined && num > max) {
      return false;
    }
    
    return true;
  }

  /**
   * Validates positive number
   */
  static isValidPositiveNumber(value: any): boolean {
    return this.isValidNumber(value, 0);
  }

  /**
   * Validates currency amount
   */
  static isValidCurrency(value: any): boolean {
    const num = Number(value);
    return this.isValidNumber(value, 0) && Number.isFinite(num) && 
           num === Math.round(num * 100) / 100; // Validates 2 decimal places
  }

  /**
   * Validates URL format
   */
  static isValidUrl(url: string): boolean {
    if (!url || typeof url !== 'string') {
      return false;
    }
    
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Validates date
   */
  static isValidDate(date: any): boolean {
    if (date instanceof Date) {
      return !isNaN(date.getTime());
    }
    
    if (typeof date === 'string') {
      const parsedDate = new Date(date);
      return !isNaN(parsedDate.getTime());
    }
    
    return false;
  }

  /**
   * Validates date range
   */
  static isValidDateRange(startDate: Date, endDate: Date): boolean {
    return this.isValidDate(startDate) && 
           this.isValidDate(endDate) && 
           startDate <= endDate;
  }

  /**
   * Validates phone number format
   */
  static isValidPhoneNumber(phone: string): boolean {
    if (!phone || typeof phone !== 'string') {
      return false;
    }
    
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  /**
   * Validates postal code format
   */
  static isValidPostalCode(postalCode: string): boolean {
    if (!postalCode || typeof postalCode !== 'string') {
      return false;
    }
    
    const postalRegex = /^[A-Z0-9]{3,10}$/i;
    return postalRegex.test(postalCode.trim());
  }

  /**
   * Validates file type
   */
  static isValidFileType(file: File, allowedTypes: string[]): boolean {
    if (!file || !allowedTypes || allowedTypes.length === 0) {
      return false;
    }
    
    return allowedTypes.includes(file.type);
  }

  /**
   * Validates file size
   */
  static isValidFileSize(file: File, maxSizeMB: number): boolean {
    if (!file || maxSizeMB <= 0) {
      return false;
    }
    
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    return file.size <= maxSizeBytes;
  }

  /**
   * Gets validation error message
   */
  static getValidationErrorMessage(field: string, rule: string, params?: any): string {
    const messages: Record<string, string> = {
      required: `${field} is required`,
      email: `${field} must be a valid email address`,
      minLength: `${field} must be at least ${params?.min} characters long`,
      maxLength: `${field} cannot exceed ${params?.max} characters`,
      min: `${field} must be at least ${params?.min}`,
      max: `${field} cannot exceed ${params?.max}`,
      pattern: `${field} format is invalid`,
      url: `${field} must be a valid URL`,
      phone: `${field} must be a valid phone number`,
      date: `${field} must be a valid date`,
      fileType: `${field} must be one of the allowed file types`,
      fileSize: `${field} size cannot exceed ${params?.maxSize}MB`
    };
    
    return messages[rule] || `${field} is invalid`;
  }

  /**
   * Sanitizes string input
   */
  static sanitizeString(input: string): string {
    if (!input || typeof input !== 'string') {
      return '';
    }
    
    return input.trim()
      .replace(/[<>\"']/g, '') // Remove potentially dangerous characters
      .substring(0, 1000); // Limit length
  }

  /**
   * Validates and sanitizes email
   */
  static sanitizeEmail(email: string): string {
    if (!email || typeof email !== 'string') {
      return '';
    }
    
    return email.toLowerCase().trim();
  }
}