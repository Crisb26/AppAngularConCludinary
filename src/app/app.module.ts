import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { DirectivasModule } from './directivas/directivas.module';

import { AppComponent } from './app.component';
import { InicioComponent } from './componentes/inicio/inicio.component';
import { CursosComponent } from './componentes/cursos/cursos.component';
import { ServiciosComponent } from './componentes/servicios/servicios.component';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { AyudaComponent } from './componentes/ayuda/ayuda.component';

import { ServicioCloudinary } from './servicios/servicio-cloudinary.service';

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    CursosComponent,
    ServiciosComponent,
    PerfilComponent,
    AyudaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DirectivasModule
  ],
  providers: [ServicioCloudinary],
  bootstrap: [AppComponent]
})
export class AppModule { }