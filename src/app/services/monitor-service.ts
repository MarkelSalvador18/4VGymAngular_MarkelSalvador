import { Injectable, signal } from '@angular/core';
import { MonitorModel } from '../models/MonitorModel';
import { HttpClient } from '@angular/common/http';
import { ApiError } from '../models/ApiError';

@Injectable({
    providedIn: 'root',
})
export class MonitorService {

    private apiUrl = 'http://localhost:3000/monitors';
    private version = signal(0);
    listaMonitores: MonitorModel[] = [];

    constructor(private http: HttpClient) {
        this.cargarMonitores();
    }

    cargarMonitores() {
        this.http.get<any[]>(this.apiUrl).subscribe((datos: any[]) => {
            const mapeados = datos.map(
                (m: any) => new MonitorModel(m.id, m.name, m.email, m.phone, m.photo ?? '')
            );
            this.listaMonitores.splice(0, this.listaMonitores.length, ...mapeados);
            this.version.update((v) => v + 1);
        });
    }


    getMonitores() {
        this.version();
        return this.listaMonitores;
    }

    nuevoMonitor(monitor: MonitorModel) {

        const body = {
            name: monitor.name,
            email: monitor.email,
            phone: monitor.phone,
            photo: monitor.photo ?? '',
        };

        this.http.post<any>(this.apiUrl, body).subscribe(() => {
            this.cargarMonitores();
        });
    }

    actualizarMonitor(id: number, name: string, email: string, phone: string, photo: string = '') {
        const body = { name, email, phone, photo };

        this.http.put<any>(`${this.apiUrl}/${id}`, body).subscribe(() => {
            this.cargarMonitores();
        });
    }

    eliminarMonitor(id: number): void {
        this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe({
            next: () => {
                this.cargarMonitores();
            },
            error: (err) => {
                const errorApi: ApiError = err.error;
                alert(`Error ${errorApi.codigo}: ${errorApi.descripcion}`);
            },
        });
    }
}


