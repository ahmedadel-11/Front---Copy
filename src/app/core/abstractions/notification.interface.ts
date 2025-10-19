import { InjectionToken } from '@angular/core';

/**
 * Notification types
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

/**
 * Notification data structure
 */
export interface NotificationData {
  type: NotificationType;
  title: string;
  message: string;
  duration?: number;
  actions?: NotificationAction[];
  data?: any;
}

/**
 * Notification action
 */
export interface NotificationAction {
  label: string;
  action: () => void;
  style?: 'primary' | 'secondary' | 'danger';
}

/**
 * Notification configuration
 */
export interface NotificationConfig {
  defaultDuration: number;
  maxNotifications: number;
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  enableSound: boolean;
  enablePersistence: boolean;
}

/**
 * Notification service interface
 * Provides user feedback and notifications
 */
export interface INotificationService {
  /**
   * Shows a success notification
   */
  success(title: string, message?: string, duration?: number): void;

  /**
   * Shows an error notification
   */
  error(title: string, message?: string, duration?: number): void;

  /**
   * Shows a warning notification
   */
  warning(title: string, message?: string, duration?: number): void;

  /**
   * Shows an info notification
   */
  info(title: string, message?: string, duration?: number): void;

  /**
   * Shows a custom notification
   */
  show(notification: NotificationData): void;

  /**
   * Clears all notifications
   */
  clear(): void;

  /**
   * Clears a specific notification
   */
  dismiss(id: string): void;

  /**
   * Gets current notifications
   */
  getNotifications(): NotificationData[];

  /**
   * Updates notification configuration
   */
  updateConfig(config: Partial<NotificationConfig>): void;
}

/**
 * Injection token for INotificationService
 */
export const NOTIFICATION_SERVICE_TOKEN = new InjectionToken<INotificationService>('NotificationService');