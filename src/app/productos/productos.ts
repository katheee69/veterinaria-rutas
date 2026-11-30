import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productos',
  imports: [RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  productos = [
    { id: 1, nombre: 'Alimento para perro adulto', precio: 450 },
    { id: 2, nombre: 'Collar antipulgas', precio: 280 },
    { id: 3, nombre: 'Shampoo medicado para mascotas', precio: 195 },
  ];
}
