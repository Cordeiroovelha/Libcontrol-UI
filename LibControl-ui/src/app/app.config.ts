import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { JwtHelperService, JwtModule } from '@auth0/angular-jwt';
import { JWT_OPTIONS} from '@auth0/angular-jwt';

import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { ConfirmationService, MessageService } from 'primeng/api';

import { routes } from './app.routes';
import { LibControlHttpInterceptor } from './security/LibControl-http-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    MessageService,
    ConfirmationService,
    provideHttpClient(
      withInterceptorsFromDi() // Importante para que os interceptores do JwtModule funcionem
    ),
    provideRouter(routes),
    // O JwtHelperService só é usado para ler o conteúdo e a validade do token.
    // Quem envia o token nas requisições é o nosso IfitnessHttpInterceptor.
    { provide: JWT_OPTIONS, useValue: {} },
    JwtHelperService,
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura
      }
    }),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LibControlHttpInterceptor,
      multi: true
    }
  ]
};