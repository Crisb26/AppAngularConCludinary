import { Component, OnInit } from '@angular/core';
import { ServicioCloudinary } from '../../servicios/servicio-cloudinary.service';

export interface Curso {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
  precio: number;
  duracion: string;
}

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.css']
})
export class CursosComponent implements OnInit {
  tituloSeccion = 'Nuestros Cursos';

  listaCursos: Curso[] = [
    {
      id: 1,
      nombre: 'Curso Angular',
      descripcion: 'Construye aplicaciones web con Angular.',
      imagen: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543467/angular_course_bq0l1w.jpg',
      precio: 59.99,
      duracion: '8 semanas'
    },
    {
      id: 2,
      nombre: 'Curso TypeScript',
      descripcion: 'Fundamentos y buenas prácticas de TypeScript.',
      imagen: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543466/typescript_course_fcg7ji.jpg',
      precio: 49.99,
      duracion: '6 semanas'
    },
    {
      id: 3,
      nombre: 'Curso JavaScript',
      descripcion: 'Curso básico/avanzado de JavaScript.',
      imagen: 'https://via.placeholder.com/400x300?text=javascript_course',
      precio: 39.99,
      duracion: '5 semanas'
    },
    {
      id: 4,
      nombre: 'Curso React',
      descripcion: 'Aprende React y su ecosistema.',
      imagen: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543464/react_course_pxktjf.jpg',
      precio: 54.99,
      duracion: '7 semanas'
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  obtenerClaseTarjeta(indice: number): { [key: string]: boolean } {
    return {
      'tarjeta-curso': true,
      'tarjeta-destacada': indice === 0
    };
  }
}