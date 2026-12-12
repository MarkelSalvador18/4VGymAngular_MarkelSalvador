import { Component, input, OnInit, output } from '@angular/core';
import { MonitorModel } from '../../models/MonitorModel';

@Component({
  imports: [],
  selector: 'app-monitor-popup',
  styleUrl: './monitor-popup.scss',
  templateUrl: './monitor-popup.html',
})
export class MonitorPopup implements OnInit {

  nombre: string = "";
  email: string = "";
  telefono: string = "";
  fotoUrl: string = "";

  mostrarCampoUrl: boolean = false;

  monitorEditar = input<MonitorModel | null>(null);

  guardar = output<MonitorModel>();
  cerrar = output<void>();

  aceptar(nombre: string, email: string, telefono: string) {
    if (!nombre.trim() || !email.trim() || !telefono.trim()) {
      alert("Rellena todos los campos");
      return;
    }

    //Con esto valido de que la URL que me pasan sea real y empiece por https
    if (this.mostrarCampoUrl == true) {
      if (!/^https?:\/\/.+\..+/.test(this.fotoUrl.trim())) {
        alert('Introduce una URL válida (http://... o https://...)');
        return;
      }
    }

    // Con esto consigo validar que se metan teléfonos correctos
    if (!/^[6789]\d{8}$/.test(telefono)) {
      alert('El teléfono debe tener 9 dígitos (ej. 612345678) sin espacios');
      return;
    }

    //Con esto consigo validar que se metan emails correctos
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
      alert('Introduce una dirección de Gmail válida sin espacios (ejemplo: nombre@gmail.com)');
      return;
    }


    let monitorGuardado = new MonitorModel(
      this.monitorEditar()?.id ?? 0,
      nombre,
      email,
      telefono,
      this.fotoUrl.trim());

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
      if (mon.photo) {
        this.fotoUrl = mon.photo;
        this.mostrarCampoUrl = true;
      }
    }
  }

  abrirCampoUrl() {
    this.mostrarCampoUrl = true;
  }

  quitarCampoUrl() {
    this.fotoUrl = "";
    this.mostrarCampoUrl = false;
  }


}
