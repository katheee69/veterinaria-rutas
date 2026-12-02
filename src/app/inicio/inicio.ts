// Component sirve para crear el componente
import { Component } from '@angular/core';

@Component({
  imports: [], // vacío porque el HTML no usa nada extra
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
// Pantalla principal, la clase está vacía porque no necesita lógica
export class Inicio {}
