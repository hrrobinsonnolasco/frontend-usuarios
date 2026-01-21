import { Component, OnInit , ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para usar el bucle for
import { UsuarioService } from '../../servicios/usuario.service.component';
import { Usuario } from '../../modelos/usuario';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [CommonModule,FormsModule], // Importamos CommonModule para usar directivas de Angular
  templateUrl: './lista-usuarios.component.html',
  styleUrl: './lista-usuarios.component.css'
})


export class ListaUsuariosComponent implements OnInit {
  usuarios: any[] = []; 
  nuevoUsuario: any = { nombre: '', email: '', pais: '' };

  // 2. Inyecta 'cdr' en el constructor
  constructor(
    private usuarioService: UsuarioService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.usuarioService.getUsuarios().subscribe(datos => {
      this.usuarios = datos; 
      console.log("Datos recibidos:", this.usuarios); 
      
      // 3. ¡ESTA ES LA CLAVE! 
      // Le dice a Angular: "¡Hey! Los datos ya llegaron, redibuja la tabla ahora mismo"
      this.cdr.detectChanges(); 
    });
  }

  // lista-usuarios.component.ts
  eliminar(id: number) {
  if(confirm("¿Estás seguro de eliminar este usuario?")) {
    this.usuarioService.eliminarUsuario(id).subscribe(() => {
      // Filtramos la lista local para que desaparezca de la vista sin recargar
      this.usuarios = this.usuarios.filter(u => u.id !== id);
      alert("Usuario eliminado con éxito");
    });
     }
  }

  guardar() {
  this.usuarioService.crearUsuario(this.nuevoUsuario).subscribe(respuesta => {
    alert("Usuario guardado con éxito");
    this.usuarios.push(respuesta); // Agrega el nuevo usuario a la tabla al instante
    this.nuevoUsuario = { nombre: '', email: '', pais: '' }; // Limpia el formulario
  });
}

  
}
