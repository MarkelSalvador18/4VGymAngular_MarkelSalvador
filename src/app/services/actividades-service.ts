import { Service } from '@angular/core';
import { ActivitiyTypeModel } from '../models/ActivityTypeModel';
import { ActivityModel } from '../models/AcitivityModel';
import { MonitorPopup } from '../components/monitor-popup/monitor-popup';
import { MonitorService } from './monitor-service';
import { MonitorModel } from '../models/MonitorModel';

@Service()
export class ActividadesService {

    listaActivity: ActivityModel[] = [];

    

    listaActivityType: ActivitiyTypeModel[] = [
        new ActivitiyTypeModel(1,"Spinning", 2),
        new ActivitiyTypeModel(2,"BodyPump", 1)
    ]

    constructor(monitor: MonitorService){
    const listaMon: MonitorModel[] = monitor.getMonitors();

    
    }

}
