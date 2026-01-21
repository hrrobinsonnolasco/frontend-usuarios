import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

// 1. Importa tu componente manualmente
import { ListaUsuariosComponent } from './componentes/lista-usuarios/lista-usuarios.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Agrégalo aquí a la lista de imports
  imports: [CommonModule,RouterOutlet, ListaUsuariosComponent], 
  templateUrl: './app.html', // Nota que aquí dice app.html, coincide con tu imagen
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'mi-interfaz-usuario';
}

