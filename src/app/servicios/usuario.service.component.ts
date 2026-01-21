import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Para hacer peticiones
import { Observable } from 'rxjs'; // Para manejar la respuesta asíncrona
import { Usuario } from '../modelos/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  // La URL donde corre tu Spring Boot en IntelliJ
  private API_URL = 'http://localhost:8081';

  constructor(private http: HttpClient) { }

  // Método para obtener los usuarios
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.API_URL}/listar`);
  }

  // usuario.service.ts
  eliminarUsuario(id: number): Observable<any> {
    // Llamamos al endpoint que creamos en Spring Boot
    return this.http.delete(`${this.API_URL}/eliminar/${id}`, { responseType: 'text' });
  }

  crearUsuario(usuario: any): Observable<any> {
    return this.http.post(`${this.API_URL}/guardar`, usuario);
  }
}