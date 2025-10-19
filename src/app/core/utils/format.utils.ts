/**
 * Format utility functions
 * Centralized formatting logic for consistent display
 */
export class FormatUtils {

  /**
   * Formats currency amount
   */
  static formatCurrency(
    amount: number, 
    currency: string = 'USD', 
    locale: string = 'en-US'
  ): string {
    if (!Number.isFinite(amount)) {
      return '$0.00';
    }

    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount);
    } catch {
      // Fallback formatting
      return `$${amount.toFixed(2)}`;
    }
  }

  /**
   * Formats number with thousand separators
   */
  static formatNumber(
    value: number, 
    locale: string = 'en-US',
    options?: Intl.NumberFormatOptions
  ): string {
    if (!Number.isFinite(value)) {
      return '0';
    }

    try {
      return new Intl.NumberFormat(locale, options).format(value);
    } catch {
      return value.toString();
    }
  }

  /**
   * Formats percentage
   */
  static formatPercentage(
    value: number, 
    decimals: number = 1,
    locale: string = 'en-US'
  ): string {
    if (!Number.isFinite(value)) {
      return '0%';
    }

    try {
      return new Intl.NumberFormat(locale, {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(value / 100);
    } catch {
      return `${value.toFixed(decimals)}%`;
    }
  }

  /**
   * Formats date
   */
  static formatDate(
    date: Date | string | number,
    format: string = 'MM/dd/yyyy',
    locale: string = 'en-US'
  ): string {
    if (!date) {
      return '';
    }

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return 'Invalid Date';
    }

    try {
      // Simple format mapping for common cases
      switch (format.toLowerCase()) {
        case 'mm/dd/yyyy':
          return dateObj.toLocaleDateString(locale);
        case 'yyyy-mm-dd':
          return dateObj.toISOString().split('T')[0];
        case 'short':
          return dateObj.toLocaleDateString(locale, { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          });
        case 'long':
          return dateObj.toLocaleDateString(locale, { 
            weekday: 'long',
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          });
        default:
          return dateObj.toLocaleDateString(locale);
      }
    } catch {
      return dateObj.toLocaleDateString();
    }
  }

  /**
   * Formats time
   */
  static formatTime(
    date: Date | string | number,
    includeSeconds: boolean = false,
    locale: string = 'en-US'
  ): string {
    if (!date) {
      return '';
    }

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return 'Invalid Time';
    }

    try {
      return dateObj.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
        second: includeSeconds ? '2-digit' : undefined
      });
    } catch {
      return dateObj.toLocaleTimeString();
    }
  }

  /**
   * Formats date and time
   */
  static formatDateTime(
    date: Date | string | number,
    locale: string = 'en-US'
  ): string {
    if (!date) {
      return '';
    }

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return 'Invalid DateTime';
    }

    try {
      return dateObj.toLocaleString(locale, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateObj.toLocaleString();
    }
  }

  /**
   * Formats relative time (e.g., "2 hours ago")
   */
  static formatRelativeTime(
    date: Date | string | number,
    locale: string = 'en-US'
  ): string {
    if (!date) {
      return '';
    }

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return 'Invalid Date';
    }

    const now = new Date();
    const diffMs = now.getTime() - dateObj.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    try {
      const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

      if (diffDay > 0) {
        return rtf.format(-diffDay, 'day');
      } else if (diffHour > 0) {
        return rtf.format(-diffHour, 'hour');
      } else if (diffMin > 0) {
        return rtf.format(-diffMin, 'minute');
      } else {
        return rtf.format(-diffSec, 'second');
      }
    } catch {
      // Fallback for browsers that don't support RelativeTimeFormat
      if (diffDay > 0) {
        return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
      } else if (diffHour > 0) {
        return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
      } else if (diffMin > 0) {
        return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
      } else {
        return 'Just now';
      }
    }
  }

  /**
   * Formats file size
   */
  static formatFileSize(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes < 0) {
      return '0 B';
    }

    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }

    return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
  }

  /**
   * Formats phone number
   */
  static formatPhoneNumber(phone: string, country: string = 'US'): string {
    if (!phone) {
      return '';
    }

    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');

    // Format based on country (simplified for US)
    if (country === 'US' && cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    } else if (country === 'US' && cleaned.length === 11 && cleaned[0] === '1') {
      return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }

    return phone; // Return original if can't format
  }

  /**
   * Formats name (Title Case)
   */
  static formatName(name: string): string {
    if (!name || typeof name !== 'string') {
      return '';
    }

    return name
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Truncates text with ellipsis
   */
  static truncateText(text: string, maxLength: number): string {
    if (!text || typeof text !== 'string') {
      return '';
    }

    if (text.length <= maxLength) {
      return text;
    }

    return text.substring(0, maxLength - 3) + '...';
  }

  /**
   * Formats array as comma-separated list
   */
  static formatList(
    items: string[], 
    conjunction: string = 'and',
    locale: string = 'en-US'
  ): string {
    if (!items || items.length === 0) {
      return '';
    }

    if (items.length === 1) {
      return items[0];
    }

    if (items.length === 2) {
      return `${items[0]} ${conjunction} ${items[1]}`;
    }

    try {
      const formatter = new Intl.ListFormat(locale, {
        style: 'long',
        type: conjunction === 'or' ? 'disjunction' : 'conjunction'
      });
      return formatter.format(items);
    } catch {
      // Fallback formatting
      const lastItem = items[items.length - 1];
      const otherItems = items.slice(0, -1);
      return `${otherItems.join(', ')}, ${conjunction} ${lastItem}`;
    }
  }
}