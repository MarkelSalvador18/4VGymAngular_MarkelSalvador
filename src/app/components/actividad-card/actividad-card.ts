import { Component, input, output } from '@angular/core';
import { ActivityModel } from '../../models/AcitivityModel';

@Component({
  imports: [],
  selector: 'app-actividad-card',
  styleUrl: './actividad-card.scss',
  templateUrl: './actividad-card.html',
})
export class ActividadCard {

  horaInicio = input<string>();
  horaFin = input<string>();
  actividad = input<ActivityModel | null>(null);

  crear = output<void>();
  eliminar = output<number>();
  editar = output<ActivityModel>();

  onCrear() {
    this.crear.emit();
  }
  onEliminar() {
    let act = this.actividad();
    if (act) {
      this.eliminar.emit(act.id);
    }
  }

  onEditar() {
    let act = this.actividad();
    if(act) {
      this.editar.emit(act);
    }
  }

}
