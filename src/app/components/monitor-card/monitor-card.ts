import { Component, input, output } from '@angular/core';
import { MonitorModel } from '../../models/MonitorModel';

@Component({
  imports: [],
  selector: 'app-monitor-card',
  styleUrl: './monitor-card.scss',
  templateUrl: './monitor-card.html',
})
export class MonitorCard {

  recibirMonitor = input<MonitorModel>();

  eliminar = output<number>();
  editar = output<MonitorModel>();

  onEliminar() {
    let mon = this.recibirMonitor();
    if (mon && mon.id !== undefined) {
      this.eliminar.emit(mon.id);
    }
  }

  onEditar() {
    let mon = this.recibirMonitor();
    if (mon) {
      this.editar.emit(mon);
    }
  }

}
