import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-login',
  template: `
    <h2>Login</h2>
    <form [formGroup]="formulario" (ngSubmit)="ingresar()">
      <input formControlName="correo" placeholder="Correo">
      <input formControlName="contraseña" type="password" placeholder="Contraseña">
      <button type="submit">Ingresar</button>
    </form>
    <p *ngIf="mensaje">{{ mensaje }}</p>
  `
})
export class LoginComponent {
  mensaje = '';
  formulario = this.fb.group({
    correo: ['', [Validators.required, Validators.email]],
    contraseña: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private servicio: UsuarioService, private router: Router) {}

  ingresar() {
    this.servicio.login(this.formulario.value).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['/dashboard']);
      },
      error: () => this.mensaje = 'Credenciales incorrectas'
    });
  }
}
