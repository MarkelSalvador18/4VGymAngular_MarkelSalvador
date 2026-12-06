import { Injectable, provideBrowserGlobalErrorListeners } from '@angular/core';
import { ActivitiyTypeModel } from '../models/ActivityTypeModel';
import { ActivityModel } from '../models/AcitivityModel';
import { MonitorService } from './monitor-service';
import { MonitorModel } from '../models/MonitorModel';

@Injectable()
export class ActividadesService {

    listaActivity: ActivityModel[] = [];

    

    listaActivityType: ActivitiyTypeModel[] = [
        new ActivitiyTypeModel(1,"Spinning", 2),
        new ActivitiyTypeModel(2,"BodyPump", 1)
    ]

    constructor(private monitor: MonitorService){
        const monitores = this.monitor.getMonitores();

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
        return this.monitor.eliminarMonitor(monitorId);
    }
    borrarActividad(id: number) {
        this.listaActivity = this.listaActivity
        .filter((act) => act.id !== id);
    }
}
