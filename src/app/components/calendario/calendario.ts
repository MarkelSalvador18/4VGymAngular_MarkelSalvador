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
  fechaTemporal: Date = new Date();

  onApply() {
    this.aplicarFecha.emit(this.fechaTemporal);
  }

  onCancel() {
    this.fechaTemporal = this.fechaActiva();
  }


}
