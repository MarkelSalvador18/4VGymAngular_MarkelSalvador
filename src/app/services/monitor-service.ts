import { Service } from '@angular/core';
import { MonitorModel } from '../models/MonitorModel';

@Service()
export class MonitorService {

    listaMonitores: MonitorModel[] = [
        new MonitorModel(1, "markel","markel@gmail.com","nada"),
        new MonitorModel(2, "anne", "anne@gmail.com", "nada"),
        new MonitorModel(3, "claudiu", "claudiu@gmail.com","nada"),
        new MonitorModel(4, "aitor", "aitor@gmail.com","nada")
    ];

    getMonitores() {
        return this.listaMonitores;
    }

    nuevoMonitor(monitor: MonitorModel) {
        
        let maxId = 0;
        for (let i = 0; i < this.listaMonitores.length; i++) {
            if (this.listaMonitores[i].id > maxId) {
                maxId = this.listaMonitores[i].id;
            }
        }

        monitor.id = maxId + 1;
        this.listaMonitores.push(monitor);
    }

    actualizarMonitor(id: number, name: string, email: string, phone: string ) {
        for (const mon of this.listaMonitores) {
            if (mon.id === id) {
                mon.name = name;
                mon.email = email;
                mon.phone = phone;
            }
        }
    }

    eliminarMonitor(id: number): void {
        this.listaMonitores = this.listaMonitores
        .filter((mon) => mon.id !== id);
    }

}
