// Component sirve para crear el componente
import { Component } from '@angular/core';
// RouterLink para los enlaces, RouterOutlet para mostrar la pantalla de la ruta
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root', // es la etiqueta que está en index.html
  imports: [RouterLink, RouterOutlet], // lo que usa app.html, sin esto no funciona el menú
  templateUrl: './app.html',
  styleUrl: './app.css',
})
// Componente principal, contiene el menú y el router-outlet, no necesita lógica
export class App {}
