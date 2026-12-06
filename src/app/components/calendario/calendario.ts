import { E } from '@angular/cdk/keycodes';
import { Component, input, output } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  imports: [MatDatepickerModule],
  providers: [provideNativeDateAdapter()],
  selector: 'app-calendario',
  styleUrl: './calendario.scss',
  templateUrl: './calendario.html',
})
export class Calendario {

  fechaActiva = input<Date>(new Date());
  aplicarFecha = output<Date>();
  fechaTemporal: Date = new Date('2026-12-07T00:00:00');

  onApply() {
    this.aplicarFecha.emit(this.fechaTemporal);
  }

  onCancel() {
    this.fechaTemporal = this.fechaActiva();
  }


}
