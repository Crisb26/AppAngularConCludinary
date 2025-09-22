import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InicioComponent } from './componentes/inicio/inicio.component';
import { CursosComponent } from './componentes/cursos/cursos.component';
import { ServiciosComponent } from './componentes/servicios/servicios.component';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { AyudaComponent } from './componentes/ayuda/ayuda.component';

const rutas: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'cursos', component: CursosComponent },
  { path: 'servicios', component: ServiciosComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: 'ayuda', component: AyudaComponent },
  { path: '**', redirectTo: '/inicio' }
];

@NgModule({
  imports: [RouterModule.forRoot(rutas)],
  exports: [RouterModule]
})
export class AppRoutingModule { }