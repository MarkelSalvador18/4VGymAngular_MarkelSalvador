import { Component, input, OnInit, output } from '@angular/core';
import { MonitorModel } from '../../models/MonitorModel';

@Component({
  imports: [],
  selector: 'app-monitor-popup',
  styleUrl: './monitor-popup.scss',
  templateUrl: './monitor-popup.html',
})
export class MonitorPopup implements OnInit{

  nombre: string = "";
  email: string = "";
  telefono: string = "";
  
  monitorEditar = input<MonitorModel | null>(null);

  guardar = output<MonitorModel>();
  cerrar = output<void>();
  
  aceptar(nombre: string, email: string, telefono: string) {
    if (nombre.trim() || email.trim() || telefono.trim()){
      alert("Rellena todos los campos");
      return;
    } 

    let monitorGuardado =new MonitorModel(
      this.monitorEditar()?.id ?? 0, 
      nombre, 
      email, 
      telefono, 
      this.monitorEditar()?.photo ?? '');

      this.guardar.emit(monitorGuardado);
  }

  cancelar() {
    this.cerrar.emit();
  }
  ngOnInit(): void {
    
    let mon = this.monitorEditar();
    if (mon) {
      this.nombre = mon.name;
      this.email = mon.email;
      this.telefono = mon.phone;
    } 
  }


}
