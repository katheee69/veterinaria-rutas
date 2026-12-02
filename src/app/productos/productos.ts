import { Component } from '@angular/core';
// RouterLink permite usar [routerLink] en el HTML
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productos',
  imports: [RouterLink], // sin esto los enlaces del HTML no funcionan
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  // Datos de ejemplo, el id es único y sirve para armar la ruta del detalle
  productos = [
    { id: 1, nombre: 'Alimento para perro adulto', precio: 450 },
    { id: 2, nombre: 'Collar antipulgas', precio: 280 },
    { id: 3, nombre: 'Shampoo medicado para mascotas', precio: 195 },
  ];
}

