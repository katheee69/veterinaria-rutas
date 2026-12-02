// Routes es el tipo que describe una lista de rutas
import { Routes } from '@angular/router';
// Se importan los componentes a los que apunta cada ruta
import { Inicio } from './inicio/inicio';
import { Productos } from './productos/productos';
import { DetalleProducto } from './detalle-producto/detalle-producto';

// Tabla de rutas: cada una une una URL con el componente que se muestra
export const routes: Routes = [
  // Ruta vacía, es la pantalla principal
  { path: '', component: Inicio },
  // /productos muestra la lista de productos
  { path: 'productos', component: Productos },
  // /productos/:id muestra el detalle, :id es el parámetro (ej: /productos/2)
  { path: 'productos/:id', component: DetalleProducto },
];
