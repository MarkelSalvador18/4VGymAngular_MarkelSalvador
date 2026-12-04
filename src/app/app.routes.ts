import { Routes } from '@angular/router';
import { MonitoresList } from './components/monitores-list/monitores-list';
import { ActividadesList } from './components/actividades-list/actividades-list';

export const routes: Routes = [
    { path: '', redirectTo: 'actividades', pathMatch: 'full' },
    { path: 'actividades', component: ActividadesList},
    { path: 'monitores', component: MonitoresList}
];
