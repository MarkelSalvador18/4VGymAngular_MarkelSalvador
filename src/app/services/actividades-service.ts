import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, tap } from 'rxjs';
import { ActivitiyTypeModel } from '../models/ActivityTypeModel';
import { ActivityModel } from '../models/AcitivityModel';
import { MonitorService } from './monitor-service';
import { MonitorModel } from '../models/MonitorModel';
import { ActivityNewModel } from '../models/ActivityNewModel';

@Injectable({
  providedIn: 'root',
})
export class ActividadesService {
  private apiUrl = 'http://localhost:3000';

  listaActivity: ActivityModel[] = [];
  listaActivityType: ActivitiyTypeModel[] = [];

  constructor(
    private http: HttpClient,
    private monitorServicio: MonitorService
  ) {
    this.cargarTipos().subscribe();
    this.cargarActividades().subscribe();
  }

  cargarTipos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/activity-types`).pipe(
      tap((datos: any[]) => {
        this.listaActivityType = datos.map(
          (t: any) => new ActivitiyTypeModel(t.id, t.name, t['number-monitors'])
        );
      })
    );
  }

  cargarActividades(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/activities`).pipe(
      tap((datos: any[]) => {
        this.listaActivity = datos.map((a: any) => {
          const tipo = new ActivitiyTypeModel(
            a.activity_type.id,
            a.activity_type.name,
            a.activity_type['number-monitors']
          );
          const monitores = (a.monitors || []).map(
            (m: any) => new MonitorModel(m.id, m.name, m.email, m.phone, m.photo ?? '')
          );
          return new ActivityModel(a.id, tipo, monitores, a.date_start, a.date_end);
        });
      })
    );
  }

  getActivityTypes(): ActivitiyTypeModel[] {
    return this.listaActivityType;
  }

  getActivityTypePorFecha(fecha?: string): ActivityModel[] {
    if (!fecha) {
      return this.listaActivity;
    }

    const partes = fecha.split('-');
    let fechaIso = fecha;
    if (partes[0].length === 2) {
      fechaIso = partes[2] + '-' + partes[1] + '-' + partes[0];
    }

    return this.listaActivity.filter((actividad) =>
      actividad.date_start.startsWith(fechaIso)
    );
  }

  //Impide borrar monitores que ya tengan una actividad asignada
  monitorAsignado(monitorId: number): boolean {
    return this.listaActivity.some((actividad) =>
      actividad.monitores.some((mon) => mon.id == monitorId)
    );
  }

  borrarActividad(id: number): Observable<any[]> {
    return this.http
      .delete<any>(`${this.apiUrl}/activities/${id}`)
      .pipe(switchMap(() => this.cargarActividades()));
  }

  aniadirActividad(nueva: ActivityNewModel): Observable<any[]> {
    const body = {
      activity_type_id: nueva.activity_type_id,
      monitors_id: nueva.monitores_id,
      date_start: nueva.date_start,
      date_end: nueva.date_end,
    };

    return this.http
      .post<any>(`${this.apiUrl}/activities`, body)
      .pipe(switchMap(() => this.cargarActividades()));
  }

  //Espera a que guarde en la Mock API y recargar la lista actualizada
  actualizarActividad(id: number, editada: ActivityNewModel): Observable<any[]> {
    const body = {
      activity_type_id: editada.activity_type_id,
      monitors_id: editada.monitores_id,
      date_start: editada.date_start,
      date_end: editada.date_end,
    };

    return this.http
      .put<any>(`${this.apiUrl}/activities/${id}`, body)
      .pipe(switchMap(() => this.cargarActividades()));
  }
}