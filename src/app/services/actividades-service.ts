import { Injectable, provideBrowserGlobalErrorListeners } from '@angular/core';
import { ActivitiyTypeModel } from '../models/ActivityTypeModel';
import { ActivityModel } from '../models/AcitivityModel';
import { MonitorService } from './monitor-service';
import { MonitorModel } from '../models/MonitorModel';
import { ActivityNewModel } from '../models/ActivityNewModel';
import { N } from '@angular/cdk/keycodes';

@Injectable()
export class ActividadesService {

    listaActivity: ActivityModel[] = [];



    listaActivityType: ActivitiyTypeModel[] = [
        new ActivitiyTypeModel(1, "Spinning", 2),
        new ActivitiyTypeModel(2, "BodyPump", 1)
    ]

    constructor(private monitorServicio: MonitorService) {
        const monitores = this.monitorServicio.getMonitores();

        this.listaActivity = [
            new ActivityModel(1,
                this.listaActivityType[0],
                [monitores[0]],
                '2026-12-03T10:00:00',
                '2026-12-03T11:00:00'),

            new ActivityModel(2,
                this.listaActivityType[1],
                [monitores[0],
                monitores[3]],
                '2026-12-03T10:00:00',
                '2026-12-03T10:00:00')
        ]
    }

    getActivityTypes() {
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

        return this.listaActivity.filter(actividad => actividad.date_start.startsWith(fechaIso))
    }

    monitorAsignado(monitorId: number): boolean {

        const existeMonitor = this.listaActivity
            .some((actividad) => actividad.monitores
                .some((mon) => mon.id == monitorId));
        return existeMonitor;
    }

    borrarMonitor(monitorId: number) {
        return this.monitorServicio.eliminarMonitor(monitorId);
    }
    borrarActividad(id: number) {
        this.listaActivity = this.listaActivity
            .filter((act) => act.id !== id);
    }

    aniadirActividad(nueva: ActivityNewModel) {
        let tipoEncontrado = this.listaActivityType[0];
        for (let act of this.listaActivityType) {
            if (act.id == nueva.activity_type_id) {
                tipoEncontrado = act;
                break;
            }
        }

        let todosMonitores = this.monitorServicio.getMonitores();
        let monitoresEncontrados: MonitorModel[] = [];

        for (let idMon of nueva.monitores_id) {
            for (let mon of todosMonitores) {
                if (mon.id == idMon) {
                    monitoresEncontrados.push(mon);
                    break;
                }
            }
        }

        let nuevoId = 1;
        for (let act of this.listaActivity) {
            if (act.id >= nuevoId) {
                nuevoId = act.id + 1;
            }
        }

        let actividadCompleta = new ActivityModel(
            nuevoId,
            tipoEncontrado,
            monitoresEncontrados,
            nueva.date_start,
            nueva.date_end);

            this.listaActivity.push(actividadCompleta);
    }

    actualizarActividad(id: number, editada: ActivityNewModel) {

        let tipoEncontrado = this.listaActivityType[0];
        for (let act of this.listaActivityType) {
            if (act.id == editada.activity_type_id) {
                tipoEncontrado = act;
                break;
            }
        }

        let todosMonitores = this.monitorServicio.getMonitores();
        let monitoresEncontrados: MonitorModel[] = [];

        for (let idMon of editada.monitores_id) {
            for (let mon of todosMonitores) {
                if (mon.id == idMon) {
                    monitoresEncontrados.push(mon);
                    break;
                }
            }
        }

        for (let act of this.listaActivity) {
            if (act.id == id) {
                act.activity_type = tipoEncontrado;
                act.monitores = monitoresEncontrados;
                break;
            }
        }
    }
}
