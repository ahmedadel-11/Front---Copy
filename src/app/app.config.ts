import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { LayoutModule } from '@angular/cdk/layout';

import { routes } from './app.routes';
import { AuthInterceptor } from './interceptors/auth.interceptor';

// Professional service providers
import { ILogger, LOGGER_SERVICE_TOKEN } from './core/abstractions/logger.interface';
import { IConfigurationService, CONFIGURATION_SERVICE_TOKEN } from './core/abstractions/configuration.interface';
import { IHttpClient, HTTP_CLIENT_TOKEN } from './core/abstractions/http-client.interface';
import { INotificationService, NOTIFICATION_SERVICE_TOKEN } from './core/abstractions/notification.interface';
import { ConsoleLoggerService } from './core/services/console-logger.service';
import { ConfigurationService } from './core/services/configuration.service';
import { HttpClientService } from './core/services/http-client.service';
import { NotificationService } from './core/services/notification.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    provideAnimationsAsync(),
    importProvidersFrom(BrowserAnimationsModule, MatSnackBarModule, LayoutModule),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    // Professional service dependencies
    {
      provide: LOGGER_SERVICE_TOKEN,
      useClass: ConsoleLoggerService
    },
    {
      provide: CONFIGURATION_SERVICE_TOKEN,
      useClass: ConfigurationService
    },
    {
      provide: HTTP_CLIENT_TOKEN,
      useClass: HttpClientService
    },
    {
      provide: NOTIFICATION_SERVICE_TOKEN,
      useClass: NotificationService
    }
  ]
};