import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/components/dashboard.component';
import { EventoListComponent } from './features/events/components/evento-list/evento-list.component';
import { EventoFormComponent } from './features/events/components/evento-form/evento-form.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'eventos', component: EventoListComponent },
    { path: 'eventos/novo', component: EventoFormComponent },
    { path: 'eventos/editar/:id', component: EventoFormComponent }
];
