import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class HomePage {
  vistaActual: string = 'login';
  constructor(private cdr: ChangeDetectorRef) {}

  cambiarVista(nuevaVista: string) {
    this.vistaActual = nuevaVista;
    this.cdr.detectChanges();
  }

  confirmarPago() {
    alert('¡Transacción procesada con éxito! Muchas gracias por tu apoyo a la Casa Hogar.');
    this.vistaActual = 'catalogo';
    this.cdr.detectChanges();
  }
}