/**
 * Application constants
 * Centralized location for all application constants
 */
export const APP_CONSTANTS = {
  
  /**
   * API related constants
   */
  API: {
    DEFAULT_TIMEOUT: 30000,
    MAX_RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000,
    PAGE_SIZE_OPTIONS: [5, 10, 20, 50, 100],
    DEFAULT_PAGE_SIZE: 10
  },

  /**
   * Validation constants
   */
  VALIDATION: {
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 100,
    MAX_EMAIL_LENGTH: 254,
    MIN_PASSWORD_LENGTH: 8,
    MAX_DESCRIPTION_LENGTH: 500,
    MIN_BILLING_LIMIT: 0,
    MAX_BILLING_LIMIT: 1000000
  },

  /**
   * UI constants
   */
  UI: {
    DEBOUNCE_TIME: 300,
    TOAST_DURATION: 5000,
    ANIMATION_DURATION: 300,
    MOBILE_BREAKPOINT: 768,
    TABLET_BREAKPOINT: 1024,
    DESKTOP_BREAKPOINT: 1200
  },

  /**
   * Storage keys
   */
  STORAGE_KEYS: {
    AUTH_TOKEN: 'billing_auth_token',
    USER_DATA: 'billing_user_data',
    THEME_PREFERENCE: 'billing_theme',
    LANGUAGE_PREFERENCE: 'billing_language',
    TABLE_SETTINGS: 'billing_table_settings'
  },

  /**
   * Date and time formats
   */
  DATE_FORMATS: {
    DISPLAY: 'MM/dd/yyyy',
    API: 'yyyy-MM-ddTHH:mm:ss.SSSZ',
    SHORT_DATE: 'MM/dd/yy',
    LONG_DATE: 'MMMM d, yyyy',
    TIME: 'HH:mm:ss',
    DATE_TIME: 'MM/dd/yyyy HH:mm'
  },

  /**
   * Currency settings
   */
  CURRENCY: {
    DEFAULT_CODE: 'USD',
    DEFAULT_SYMBOL: '$',
    DECIMAL_PLACES: 2,
    THOUSANDS_SEPARATOR: ',',
    DECIMAL_SEPARATOR: '.'
  },

  /**
   * Error messages
   */
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'Network error occurred. Please check your connection.',
    UNAUTHORIZED: 'You are not authorized to perform this action.',
    FORBIDDEN: 'Access to this resource is forbidden.',
    NOT_FOUND: 'The requested resource was not found.',
    SERVER_ERROR: 'An internal server error occurred. Please try again later.',
    VALIDATION_ERROR: 'Please check your input and try again.',
    TIMEOUT_ERROR: 'Request timed out. Please try again.',
    UNKNOWN_ERROR: 'An unexpected error occurred.'
  },

  /**
   * Success messages
   */
  SUCCESS_MESSAGES: {
    CREATED: 'Item created successfully.',
    UPDATED: 'Item updated successfully.',
    DELETED: 'Item deleted successfully.',
    SAVED: 'Changes saved successfully.',
    IMPORTED: 'Data imported successfully.',
    EXPORTED: 'Data exported successfully.'
  },

  /**
   * Routes
   */
  ROUTES: {
    LOGIN: '/login',
    DASHBOARD: '/dashboard',
    COMPANIES: '/companies',
    WORKERS: '/workers',
    WORKER_CLASSES: '/worker-classes',
    LIMITS: '/limits',
    LIMIT_RESOLUTION: '/limit-resolution',
    PROFILE: '/profile',
    SETTINGS: '/settings'
  },

  /**
   * Regular expressions
   */
  REGEX: {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^[\+]?[1-9][\d]{0,15}$/,
    POSTAL_CODE: /^[A-Z0-9]{3,10}$/i,
    ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
    NUMERIC: /^[0-9]+$/,
    DECIMAL: /^[0-9]+(\.[0-9]+)?$/
  },

  /**
   * File upload constants
   */
  FILE_UPLOAD: {
    MAX_SIZE_MB: 10,
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'text/csv', 'application/pdf'],
    ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.csv', '.pdf']
  },

  /**
   * Pagination constants
   */
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_SIZE: 10,
    MAX_SIZE: 100,
    SIZE_OPTIONS: [10, 25, 50, 100]
  },

  /**
   * Theme constants
   */
  THEMES: {
    LIGHT: 'light',
    DARK: 'dark',
    AUTO: 'auto'
  },

  /**
   * Language constants
   */
  LANGUAGES: {
    ENGLISH: 'en',
    SPANISH: 'es',
    FRENCH: 'fr',
    GERMAN: 'de'
  },

  /**
   * HTTP status codes
   */
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    INTERNAL_SERVER_ERROR: 500,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503
  }
} as const;

/**
 * Type for application constants to ensure type safety
 */
export type AppConstants = typeof APP_CONSTANTS;