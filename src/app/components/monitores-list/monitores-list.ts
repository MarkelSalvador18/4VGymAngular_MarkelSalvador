import { Component } from '@angular/core';
import { MonitorService } from '../../services/monitor-service';
import { ActividadesService } from '../../services/actividades-service';
import { MonitorModel } from '../../models/MonitorModel';
import { MonitorCard } from '../monitor-card/monitor-card';
import { MonitorPopup } from '../monitor-popup/monitor-popup';

@Component({
  imports: [MonitorCard, MonitorPopup],
  selector: 'app-monitores-list',
  styleUrl: './monitores-list.scss',
  templateUrl: './monitores-list.html',
})
export class MonitoresList {

  monitores: MonitorModel[] = [];
  buscarMon: string;
  numeroDeMonitor: number;
  mostrarPopup: boolean = false;
  monitorSeleccionado: MonitorModel | null = null;

  constructor(private monServicio: MonitorService, private actividadServicio: ActividadesService) {

    this.monitores = this.monServicio.getMonitores();
    this.buscarMon = "";
    this.numeroDeMonitor = 0;
  }

  filtrarMonitores() {
    let monitoresEncontrados: MonitorModel[] = [];
    for (let mon of this.monServicio.getMonitores()) {
      if (mon.name.toLowerCase().includes(this.buscarMon.toLocaleLowerCase())) {
        monitoresEncontrados.push(mon);
      }
    }
    return monitoresEncontrados;
  }

  mostrarMonitores() {
    return this.filtrarMonitores().slice(this.numeroDeMonitor, this.numeroDeMonitor + 3);
  }

  buscarMonitor(texto: string) {
    this.buscarMon = texto;
    this.numeroDeMonitor = 0;
  }

  borrarMonitor(id: number) {
    if (this.actividadServicio.monitorAsignado(id) == true) {
      alert("No se puede borrar porque tiene actividades asignadas");
    } else {
      this.monServicio.eliminarMonitor(id);
      this.monitores = this.monServicio.getMonitores();
    }

  }
  anterior() {
    if (this.numeroDeMonitor > 0) {
      this.numeroDeMonitor = this.numeroDeMonitor - 1;
    }
  }

  siguiente() {
    if (this.numeroDeMonitor + 3 < this.filtrarMonitores().length) {
      this.numeroDeMonitor = this.numeroDeMonitor + 1;
    }
  }

  abrirPopupNuevo() {
    this.monitorSeleccionado = null;
    this.mostrarPopup = true;
  }

  abrirPopupEditar(mon: MonitorModel) {
    this.monitorSeleccionado = mon;
    this.mostrarPopup = true;
  }

  cerrarPopup() {
    this.mostrarPopup = false;
  }

  guardarMonitor(mon: MonitorModel) {
    if (this.monitorSeleccionado == null) {
      this.monServicio.nuevoMonitor(mon);
    } else {
      this.monServicio.actualizarMonitor(
        this.monitorSeleccionado.id,
        mon.name,
        mon.email,
        mon.phone,
        mon.photo ?? ''
      );
    }
    this.monitores = this.monServicio.getMonitores();
    this.mostrarPopup = false;
  }
}
