import { ChangeDetectorRef, Component } from '@angular/core';
import { ActividadCard } from '../actividad-card/actividad-card';
import { ActividadesService } from '../../services/actividades-service';
import { Calendario } from '../calendario/calendario';
import { ActividadPopup } from '../actividad-popup/actividad-popup';
import { ActivityModel } from '../../models/AcitivityModel';
import { ActivityNewModel } from '../../models/ActivityNewModel';

@Component({
  imports: [ActividadCard, Calendario, ActividadPopup],
  selector: 'app-actividades-list',
  styleUrl: './actividades-list.scss',
  templateUrl: './actividades-list.html',
})
export class ActividadesList {
  fechaActual = new Date();

  franjas = [
    { inicio: '10:00', fin: '11:30' },
    { inicio: '13:30', fin: '15:00' },
    { inicio: '17:30', fin: '19:00' },
  ];

  mostrarPopup = false;
  actividadSeleccionada: ActivityModel | null = null;
  franjaSeleccionada = { inicio: '', fin: '' };

  constructor(
    private actividadServicio: ActividadesService,
    private cdr: ChangeDetectorRef
  ) {
    this.actividadServicio.cargarActividades().subscribe(() => {
      this.cdr.detectChanges();
    });
  }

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
    this.actividadServicio.borrarActividad(id).subscribe(() => {
      this.cdr.detectChanges();
    });
  }

  abrirCrear(franja: { inicio: string; fin: string }) {
    this.franjaSeleccionada = franja;
    this.actividadSeleccionada = null;
    this.mostrarPopup = true;
  }

  abrirEditar(act: ActivityModel) {
    this.actividadSeleccionada = act;
    this.mostrarPopup = true;
  }

  cerrarPopup() {
    this.mostrarPopup = false;
  }

  guardarActividad(datos: { tipoId: number; monitoresId: number[] }) {
    if (this.actividadSeleccionada === null) {
      let inicio = `${this.obtenerFechaIso()}T${this.franjaSeleccionada.inicio}:00`;
      let fin = `${this.obtenerFechaIso()}T${this.franjaSeleccionada.fin}:00`;

      let nueva = new ActivityNewModel(0, datos.tipoId, datos.monitoresId, inicio, fin);
      this.actividadServicio.aniadirActividad(nueva).subscribe(() => {
        this.mostrarPopup = false;
        this.cdr.detectChanges();
      });
    } else {
      let editada = new ActivityNewModel(
        this.actividadSeleccionada.id,
        datos.tipoId,
        datos.monitoresId,
        this.actividadSeleccionada.date_start,
        this.actividadSeleccionada.date_end
      );
      this.actividadServicio
        .actualizarActividad(this.actividadSeleccionada.id, editada)
        .subscribe(() => {
          this.mostrarPopup = false;
          this.cdr.detectChanges();
        });
    }
  }
}