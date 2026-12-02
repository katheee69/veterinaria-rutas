// ApplicationConfig es el tipo de la configuración global de la app
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
// provideRouter activa el sistema de rutas
import { provideRouter } from '@angular/router';
// Se importa la tabla de rutas de app.routes.ts
import { routes } from './app.routes';

// Configuración global de la app, main.ts la usa para arrancar
export const appConfig: ApplicationConfig = {
  providers: [
    // Captura los errores globales del navegador (viene por defecto)
    provideBrowserGlobalErrorListeners(),
    // Activa el router con nuestras rutas, sin esto no funciona la navegación
    provideRouter(routes),
  ],
};
