import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  tituloSeccion = 'Bienvenido a Nuestra Plataforma';
  mensajeBienvenida = 'Descubre todos nuestros cursos y servicios educativos de calidad';
  mostrarContenido = true;
  estilosPersonalizados = {
    'background': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'color': 'white',
    'padding': '2rem',
    'border-radius': '10px',
    'text-align': 'center'
  };

  constructor() { }
}