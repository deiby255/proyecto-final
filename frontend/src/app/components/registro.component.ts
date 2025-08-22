import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-registro',
  template: `
    <h2>Registro</h2>
    <form [formGroup]="formulario" (ngSubmit)="registrar()">
      <input formControlName="nombre" placeholder="Nombre" />
      <input formControlName="correo" placeholder="Correo" />
      <input formControlName="contrasena" type="password" placeholder="Contraseña" />
      <button type="submit">Registrar</button>
    </form>
    <p *ngIf="mensaje">{{ mensaje }}</p>
  `
})
export class RegistroComponent {
  mensaje = '';
  formulario = this.fb.group({
    nombre: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    contrasena: ['', Validators.required]  // <-- sin ñ
  });

  constructor(private fb: FormBuilder, private servicio: UsuarioService) {}

  registrar() {
    // Log útil para verificar qué se envía
    console.log('Form value:', this.formulario.value);
    this.servicio.registrar(this.formulario.value).subscribe({
      next: () => this.mensaje = 'Usuario registrado con éxito',
      error: (err) => {
        console.error('Error registro:', err);
        this.mensaje = 'Error al registrar';
      }
    });
  }
}
