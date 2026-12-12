import { Component, input, output } from '@angular/core';
import { MonitorService } from '../../services/monitor-service';
import { ActividadesService } from '../../services/actividades-service';
import { ActivityModel } from '../../models/AcitivityModel';
import { ActivitiyTypeModel } from '../../models/ActivityTypeModel';
import { MonitorModel } from '../../models/MonitorModel';

@Component({
  imports: [],
  selector: 'app-actividad-popup',
  styleUrl: './actividad-popup.scss',
  templateUrl: './actividad-popup.html',
})
export class ActividadPopup {

  monitoresElegidos: number[] = [];
  tipoElegidoId: number = 0;
  tiposActividad: ActivitiyTypeModel[] = [];
  listaMonitores: MonitorModel[] = [];
  actividadesEditar = input<ActivityModel | null>(null);

  guardar = output<{ tipoId: number; monitoresId: number[] }>();
  cerrar = output<void>();


  constructor(private monitorServicio: MonitorService,
    private actividadServicio: ActividadesService) {
    this.tiposActividad = this.actividadServicio.getActivityTypes();
    this.listaMonitores = this.monitorServicio.getMonitores();
  }

  ngOnInit() {
    let act = this.actividadesEditar();
    if (act) {
      this.tipoElegidoId = act.activity_type.id;
      this.monitoresElegidos = act.monitores.map(m => m.id);
    }
  }

  //Genera tantos huecos select como monitores que pida en la actividad
  cambiarTipo(valor: string) {
    this.tipoElegidoId = Number(valor);
    this.monitoresElegidos = [];

    for (let tipo of this.tiposActividad) {
      if (tipo.id == this.tipoElegidoId) {
        this.monitoresElegidos = new Array(tipo.numberMonitors).fill(0);
        break;
      }
    }
  }

  cambiarMonitor(indice: number, valor: string) {
    this.monitoresElegidos[indice] = Number(valor);
  }

  aceptar() {
    if (this.tipoElegidoId == 0 || this.monitoresElegidos.includes(0)) {
      alert('Selecciona el tipo de actividad y todos los monitores.');
      return;
    }

    if (new Set(this.monitoresElegidos).size != this.monitoresElegidos.length) {
      alert('No puedes repetir el mismo monitor en la misma actividad.');
      return;
    }

    this.guardar.emit({
      tipoId: this.tipoElegidoId,
      monitoresId: this.monitoresElegidos,
    });
  }
  
   cancelar() {
    this.cerrar.emit();
  }

}
