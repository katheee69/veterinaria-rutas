// Component sirve para crear el componente, inject para pedir servicios
import { Component, inject } from '@angular/core';
// ActivatedRoute lee la ruta actual, Router sirve para navegar
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detalle-producto',
  imports: [], // vacío porque el HTML no usa routerLink
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css',
})
export class DetalleProducto {
  // Para leer el id que viene en la URL
  private route = inject(ActivatedRoute);
  // Para cambiar de ruta desde el código
  private router = inject(Router);

  // Guarda el id de la URL (en /productos/2 vale "2"), siempre llega como texto
  id = this.route.snapshot.paramMap.get('id');

  // Regresa a la lista de productos cuando se presiona el botón Volver
  volver() {
    this.router.navigate(['/productos']);
  }
}
