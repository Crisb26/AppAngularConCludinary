import { Component, OnInit } from '@angular/core';
import { ServicioCloudinary } from '../../servicios/servicio-cloudinary.service';

export interface Servicio {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
  caracteristicas: string[];
  disponible: boolean;
}

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.css']
})
export class ServiciosComponent implements OnInit {
  tituloSeccion = 'Nuestros Servicios';

  listaServicios: Servicio[] = [
    {
      id: 1,
      nombre: 'Mentoría Personalizada',
      descripcion: 'Recibe orientación directa de expertos en tecnología',
      imagen: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543462/mentoria_service_gm92dk.jpg',
      caracteristicas: ['Sesiones 1:1', 'Plan personalizado', 'Seguimiento continuo'],
      disponible: true
    },
    {
      id: 2,
      nombre: 'Consultoría Técnica',
      descripcion: 'Soluciones tecnológicas para tu empresa',
      imagen: 'https://via.placeholder.com/350x250?text=consultoria_service',
      caracteristicas: ['Análisis técnico', 'Arquitectura de software', 'Code review'],
      disponible: true
    },
    {
      id: 3,
      nombre: 'Bootcamp Intensivo',
      descripcion: 'Programa intensivo de 3 meses para desarrolladores',
      imagen: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543467/bootcamp_service_ynrpub.jpg',
      caracteristicas: ['Proyectos reales', 'Networking', 'Bolsa de trabajo'],
      disponible: false
    },
    {
      id: 4,
      nombre: 'Soporte Técnico',
      descripcion: 'Asistencia técnica especializada 24/7',
      imagen: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543462/soporte_service_i0ntzc.jpg',
      caracteristicas: ['Disponibilidad 24/7', 'Múltiples canales', 'Respuesta rápida'],
      disponible: true
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  obtenerEstadoServicio(disponible: boolean): { [key: string]: any } {
    return {
      color: disponible ? '#27ae60' : '#e74c3c',
      'font-weight': 'bold'
    };
  }

  obtenerClaseBoton(disponible: boolean): { [key: string]: boolean } {
    return {
      'boton-contratar': true,
      'boton-disponible': disponible,
      'boton-no-disponible': !disponible
    };
  }
}