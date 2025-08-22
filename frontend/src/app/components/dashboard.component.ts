import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <h2>Usuarios registrados</h2>
    <button (click)="cargar()">Refrescar</button>

    <div *ngIf="cargando">Cargando...</div>
    <p *ngIf="!cargando && mensaje">{{ mensaje }}</p>

    <table *ngIf="!cargando && usuarios.length" border="1" cellpadding="6" cellspacing="0" style="margin-top:12px;">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Correo</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let u of usuarios; trackBy: trackById">
          <td>{{ u.nombre }}</td>
          <td>{{ u.correo }}</td>
        </tr>
      </tbody>
    </table>
  `
})
export class DashboardComponent implements OnInit {
  usuarios: any[] = [];
  cargando = false;
  mensaje = '';

  constructor(private usuarioSrv: UsuarioService) {}

  ngOnInit(): void { this.cargar(); }

  cargar() {
    this.cargando = true;
    this.mensaje = '';
    this.usuarioSrv.listar().subscribe({
      next: (data) => {
        // Si por error el backend devuelve un objeto, conviértelo en array:
        this.usuarios = Array.isArray(data) ? data : (data ? [data] : []);
        if (!this.usuarios.length) this.mensaje = 'No hay usuarios registrados aún.';
        this.cargando = false;
      },
      error: () => {
        this.mensaje = 'No se pudo cargar la lista';
        this.cargando = false;
      }
    });
  }

  trackById(_i: number, item: any) { return item._id; }
}
