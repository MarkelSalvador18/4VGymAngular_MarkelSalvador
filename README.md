# 4V Gym - Gestión de Actividades y Monitores

Proyecto desarrollado en Angular para la asignatura de Desarrollo de Interfaces (2º DAM). Consiste en una aplicación web pensada para Tablet/Laptop que permite gestionar las actividades diarias y los monitores del gimnasio 4V Gym, conectado a una Mock API local

## Entorno de desarrollo

Para desarrollar y probar el proyecto se han utilizado las siguientes herramientas:

- **Node.js:** v24.x (con npm)
- **Angular CLI / Angular:** v22
- **Angular Material:** v22 (utilizado para el componente de calendario)
- **Mock API local:** Express + CORS (servidor en memoria sobre JSON en el puerto `3000`)
- **Editor:** Visual Studio Code

## Instrucciones para ejecutar y continuar el desarrollo

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/MarkelSalvador18/4VGymAngular_MarkelSalvador
   cd 4VGymAngular
   npm install
   ```

2. **Levantar la Mock API (Terminal 1):**
   La aplicación consume los datos desde `http://localhost:3000`. Antes de usar la web hay que dejar corriendo el servidor mock:
   ```bash
   node mock-api/server.js
   ```
   *(Nota: los datos iniciales están en `mock-api/mock-data/`. Los cambios al crear, editar o borrar se guardan en memoria mientras el servidor esté encendido).*

3. **Levantar la aplicación Angular (Terminal 2):**
   En otra terminal, iniciar el servidor de desarrollo de Angular:
   ```bash
   ng serve -o
   ```
   La aplicación se abrirá en `http://localhost:4200`.

### Estructura del proyecto para seguir desarrollando

- `src/app/models/`: Clases de los modelos de datos según el esquema OpenAPI (`MonitorModel`, `ActivityModel`, `ActivityNewModel`, `ActivityTypeModel`).
- `src/app/services/`: Servicios con `HttpClient` que comunican Angular con la Mock API (`MonitorService` y `ActividadesService`).
- `src/app/components/`: Componentes reutilizables divididos por responsabilidad.
- `mock-api/`: Servidor Express (`server.js`), rutas REST (`routes/`) y JSON iniciales (`mock-data/`).

## Diagrama de componentes Angular

```mermaid
flowchart TD
    App["App (Layout principal)"] --> Header["Header (Cabecera 4V GYM)"]
    App --> Router["RouterOutlet"]
    App --> Footer["Footer (Navegación Actividades / Monitores)"]

    Router --> ActList["ActividadesList (Vista de Actividades)"]
    Router --> MonList["MonitoresList (Vista de Monitores)"]

    ActList --> Cal["Calendario (Selector de fecha)"]
    ActList --> ActCard["ActividadCard (Componente reutilizable x3 franjas)"]
    ActList --> ActPopup["ActividadPopup (Modal alta/edición con 1..N monitores)"]

    MonList --> MonCard["MonitorCard (Componente reutilizable carrusel x3)"]
    MonList --> MonPopup["MonitorPopup (Modal alta/edición de monitor)"]
```
