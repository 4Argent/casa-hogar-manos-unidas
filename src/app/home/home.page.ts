import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class HomePage {

  vistaActual = 'login';

  // Login
  loginEmail = '';
  loginPassword = '';
  mostrarPassword = false;

  // Registro
  regNombre = '';
  regEmail = '';
  regPassword = '';
  regConfirm = '';
  mostrarConfirm = false;
  aceptaTerminos = false;

  // Recuperar
  recuperarEmail = '';
  correoEnviado = false;

  constructor(private cdr: ChangeDetectorRef) {}

  cambiarVista(nuevaVista: string) {
    if (nuevaVista === 'login') {
      this.mostrarPassword = false;
      this.correoEnviado = false;
    }
    if (nuevaVista === 'registro') {
      this.mostrarPassword = false;
      this.mostrarConfirm = false;
    }
    if (nuevaVista === 'recuperar') {
      this.correoEnviado = false;
      this.recuperarEmail = '';
    }
    this.vistaActual = nuevaVista;
    this.cdr.detectChanges();
  }

  cerrarSesion() {
    this.loginEmail = '';
    this.loginPassword = '';
    this.vistaActual = 'login';
    this.cdr.detectChanges();
  }

  enviarRecuperacion() {
    if (this.recuperarEmail.trim()) {
      this.correoEnviado = true;
      this.cdr.detectChanges();
    }
  }

  confirmarPago() {
    alert('¡Transacción procesada con éxito! Muchas gracias por tu apoyo.');
    this.vistaActual = 'catalogo';
    this.cdr.detectChanges();
  }
}