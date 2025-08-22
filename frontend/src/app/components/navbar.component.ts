import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template: `
    <nav>
      <a routerLink="/">Login</a> |
      <a routerLink="/registro">Registro</a> |
      <a routerLink="/dashboard">Dashboard</a>
    </nav>
  `
})
export class NavbarComponent {}
