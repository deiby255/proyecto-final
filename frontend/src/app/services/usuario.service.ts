import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private apiUrl = environment.apiUrl; // 'http://localhost:4000/api'

  constructor(private http: HttpClient) {}

  registrar(datos: any) {
    const payload = {
      nombre: datos.nombre,
      correo: datos.correo,
      // toma 'contrasena' o 'contraseña' si llegara así
      contrasena: datos.contrasena ?? datos['contraseña']
    };
    console.log('POST a', `${this.apiUrl}/usuarios/registro`, payload);
    return this.http.post(`${this.apiUrl}/usuarios/registro`, payload);
  }

  login(datos: any) {
    const payload = {
      correo: datos.correo,
      contrasena: datos.contrasena ?? datos['contraseña']
    };
    return this.http.post<{ token: string }>(`${this.apiUrl}/usuarios/login`, payload);
  }

  perfil() {
    const headers = new HttpHeaders({ 'Authorization': localStorage.getItem('token') || '' });
    return this.http.get<any>(`${this.apiUrl}/usuarios/perfil`, { headers });
  }

  listar() {
  return this.http.get<any[]>(`${this.apiUrl}/usuarios`);
}

}
