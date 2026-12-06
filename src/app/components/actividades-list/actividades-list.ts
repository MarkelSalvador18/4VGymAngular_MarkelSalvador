import { Component } from '@angular/core';
import { ActividadCard } from '../actividad-card/actividad-card';
import { ActividadesService } from '../../services/actividades-service';
import { Calendario } from '../calendario/calendario';

@Component({
  imports: [ActividadCard, Calendario],
  selector: 'app-actividades-list',
  styleUrl: './actividades-list.scss',
  templateUrl: './actividades-list.html',
})
export class ActividadesList {
  fechaActual = new Date('2023-12-07T00:00:00');

  franjas = [
    { inicio: '10:00', fin: '11:30' },
    { inicio: '13:30', fin: '15:00' },
    { inicio: '17:30', fin: '19:00' },
  ];

  constructor(private actividadServicio: ActividadesService) {}

  diaAnterior() {
    let fechaNueva = new Date(this.fechaActual);
    fechaNueva.setDate(fechaNueva.getDate() - 1);
    this.fechaActual = fechaNueva;
  }

  diaSiguiente() {
    let fechaNueva = new Date(this.fechaActual);
    fechaNueva.setDate(fechaNueva.getDate() + 1);
    this.fechaActual = fechaNueva;
  }

  textoFecha(): string {
    const meses = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
    ];

    let dia = this.fechaActual.getDate();
    let mes = meses[this.fechaActual.getMonth()];
    let anio = this.fechaActual.getFullYear();

    return `${dia} ${mes} ${anio}`;
  }

  obtenerFechaIso(): string {
    let anio = this.fechaActual.getFullYear();
    let mes = (this.fechaActual.getMonth() + 1).toString().padStart(2, '0');
    let dia = this.fechaActual.getDate().toString().padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
  }

  obtenerActividad(horaInicio: string) {
    let fechaIso = this.obtenerFechaIso();
    let listaDia = this.actividadServicio.getActivityTypePorFecha(fechaIso);

    for (let act of listaDia) {
      if (act.date_start.includes(horaInicio)) {
        return act;
      }
    }
    return null;
  }

  borrarActividad(id: number) {
    this.actividadServicio.borrarActividad(id);
  }
}