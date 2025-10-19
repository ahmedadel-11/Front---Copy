import { Injectable, Inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { 
  INotificationService, 
  NotificationData, 
  NotificationConfig, 
  NotificationType 
} from '../abstractions/notification.interface';
import { ILogger, LOGGER_SERVICE_TOKEN } from '../abstractions/logger.interface';

/**
 * Internal notification with ID
 */
interface InternalNotification extends NotificationData {
  id: string;
  timestamp: number;
  autoClose?: boolean;
}

/**
 * Professional notification service implementation
 * Provides centralized user feedback and notifications
 */
@Injectable({
  providedIn: 'root'
})
export class NotificationService implements INotificationService {
  private readonly notifications$ = new BehaviorSubject<InternalNotification[]>([]);
  private config: NotificationConfig = {
    defaultDuration: 5000,
    maxNotifications: 5,
    position: 'top-right',
    enableSound: false,
    enablePersistence: false
  };

  constructor(
    @Inject(LOGGER_SERVICE_TOKEN) private logger: ILogger
  ) {
    this.loadPersistedNotifications();
  }

  /**
   * Shows a success notification
   */
  success(title: string, message?: string, duration?: number): void {
    this.show({
      type: 'success',
      title,
      message: message || '',
      duration
    });
  }

  /**
   * Shows an error notification
   */
  error(title: string, message?: string, duration?: number): void {
    this.show({
      type: 'error',
      title,
      message: message || '',
      duration: duration || 0 // Errors don't auto-close by default
    });
  }

  /**
   * Shows a warning notification
   */
  warning(title: string, message?: string, duration?: number): void {
    this.show({
      type: 'warning',
      title,
      message: message || '',
      duration
    });
  }

  /**
   * Shows an info notification
   */
  info(title: string, message?: string, duration?: number): void {
    this.show({
      type: 'info',
      title,
      message: message || '',
      duration
    });
  }

  /**
   * Shows a custom notification
   */
  show(notification: NotificationData): void {
    const internalNotification: InternalNotification = {
      ...notification,
      id: this.generateId(),
      timestamp: Date.now(),
      duration: notification.duration ?? this.config.defaultDuration,
      autoClose: (notification.duration ?? this.config.defaultDuration) > 0
    };

    this.logger.debug(`Showing ${notification.type} notification`, {
      title: notification.title,
      message: notification.message,
      id: internalNotification.id
    });

    this.addNotification(internalNotification);

    // Auto-close if duration is set
    if (internalNotification.autoClose && internalNotification.duration! > 0) {
      setTimeout(() => {
        this.dismiss(internalNotification.id);
      }, internalNotification.duration);
    }

    // Play sound if enabled
    if (this.config.enableSound) {
      this.playNotificationSound(notification.type);
    }

    // Persist if enabled
    if (this.config.enablePersistence) {
      this.persistNotifications();
    }
  }

  /**
   * Clears all notifications
   */
  clear(): void {
    this.logger.debug('Clearing all notifications');
    this.notifications$.next([]);
    
    if (this.config.enablePersistence) {
      this.clearPersistedNotifications();
    }
  }

  /**
   * Clears a specific notification
   */
  dismiss(id: string): void {
    const currentNotifications = this.notifications$.value;
    const updatedNotifications = currentNotifications.filter(n => n.id !== id);
    
    this.logger.debug(`Dismissing notification ${id}`);
    this.notifications$.next(updatedNotifications);

    if (this.config.enablePersistence) {
      this.persistNotifications();
    }
  }

  /**
   * Gets current notifications
   */
  getNotifications(): NotificationData[] {
    return this.notifications$.value.map(n => ({
      type: n.type,
      title: n.title,
      message: n.message,
      duration: n.duration,
      actions: n.actions,
      data: n.data
    }));
  }

  /**
   * Gets notifications as observable
   */
  getNotifications$(): Observable<InternalNotification[]> {
    return this.notifications$.asObservable();
  }

  /**
   * Updates notification configuration
   */
  updateConfig(config: Partial<NotificationConfig>): void {
    this.config = { ...this.config, ...config };
    this.logger.debug('Updated notification configuration', config);
  }

  /**
   * Gets current configuration
   */
  getConfig(): NotificationConfig {
    return { ...this.config };
  }

  /**
   * Adds notification to the list
   */
  private addNotification(notification: InternalNotification): void {
    const currentNotifications = this.notifications$.value;
    let updatedNotifications = [...currentNotifications, notification];

    // Limit the number of notifications
    if (updatedNotifications.length > this.config.maxNotifications) {
      updatedNotifications = updatedNotifications.slice(-this.config.maxNotifications);
    }

    this.notifications$.next(updatedNotifications);
  }

  /**
   * Generates unique notification ID
   */
  private generateId(): string {
    return `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Plays notification sound based on type
   */
  private playNotificationSound(type: NotificationType): void {
    try {
      // Create audio context if available
      if ('AudioContext' in window || 'webkitAudioContext' in window) {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Different frequencies for different notification types
        const frequencies = {
          success: 800,
          info: 600,
          warning: 400,
          error: 200
        };

        oscillator.frequency.setValueAtTime(frequencies[type], audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
      }
    } catch (error) {
      this.logger.warn('Failed to play notification sound', error);
    }
  }

  /**
   * Persists notifications to localStorage
   */
  private persistNotifications(): void {
    try {
      const notifications = this.notifications$.value;
      localStorage.setItem('app_notifications', JSON.stringify(notifications));
    } catch (error) {
      this.logger.warn('Failed to persist notifications', error);
    }
  }

  /**
   * Loads persisted notifications from localStorage
   */
  private loadPersistedNotifications(): void {
    if (!this.config.enablePersistence) {
      return;
    }

    try {
      const stored = localStorage.getItem('app_notifications');
      if (stored) {
        const notifications: InternalNotification[] = JSON.parse(stored);
        
        // Filter out old notifications (older than 24 hours)
        const dayAgo = Date.now() - (24 * 60 * 60 * 1000);
        const validNotifications = notifications.filter(n => n.timestamp > dayAgo);
        
        this.notifications$.next(validNotifications);
        
        this.logger.debug(`Loaded ${validNotifications.length} persisted notifications`);
      }
    } catch (error) {
      this.logger.warn('Failed to load persisted notifications', error);
      this.clearPersistedNotifications();
    }
  }

  /**
   * Clears persisted notifications
   */
  private clearPersistedNotifications(): void {
    try {
      localStorage.removeItem('app_notifications');
    } catch (error) {
      this.logger.warn('Failed to clear persisted notifications', error);
    }
  }

  /**
   * Shows error notification from Error object
   */
  showError(error: Error, context?: string): void {
    const title = context ? `${context} Failed` : 'Error';
    this.error(title, error.message);
    
    this.logger.error(title, error, { context });
  }

  /**
   * Shows loading notification (returns dismiss function)
   */
  showLoading(title: string, message?: string): () => void {
    const notification: NotificationData = {
      type: 'info',
      title,
      message: message || 'Please wait...',
      duration: 0 // Don't auto-close
    };

    const internalNotification: InternalNotification = {
      ...notification,
      id: this.generateId(),
      timestamp: Date.now(),
      autoClose: false
    };

    this.addNotification(internalNotification);

    // Return dismiss function
    return () => this.dismiss(internalNotification.id);
  }

  /**
   * Shows confirmation notification with actions
   */
  showConfirmation(
    title: string,
    message: string,
    onConfirm: () => void,
    onCancel?: () => void
  ): void {
    const notification: NotificationData = {
      type: 'warning',
      title,
      message,
      duration: 0, // Don't auto-close
      actions: [
        {
          label: 'Confirm',
          action: () => {
            onConfirm();
            // Notification will be dismissed automatically when action is clicked
          },
          style: 'primary'
        },
        {
          label: 'Cancel',
          action: () => {
            if (onCancel) onCancel();
            // Notification will be dismissed automatically when action is clicked
          },
          style: 'secondary'
        }
      ]
    };

    this.show(notification);
  }
}