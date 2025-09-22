import { Component, OnInit } from '@angular/core';
import { ServicioCloudinary } from '../../servicios/servicio-cloudinary.service';

export interface PerfilUsuario {
  nombre: string;
  email: string;
  telefono: string;
  fechaRegistro: Date;
  cursosCompletados: number;
  nivel: string;
  avatar: string;
  intereses: string[];
  activo: boolean;
}

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  usuarioPerfil = {} as PerfilUsuario;
  modoEdicion = false;
  tituloSeccion = 'Mi Perfil';

  constructor() { }

  ngOnInit(): void {
    this.cargarPerfilUsuario();
  }

  private cargarPerfilUsuario(): void {
    this.usuarioPerfil = {
      nombre: 'Cristopher Bueno',
      email: 'buenocris02@email.com',
      telefono: '+57 3100000000',
      fechaRegistro: new Date('2023-01-15'),
      cursosCompletados: 5,
      nivel: 'Intermedio',
      avatar: 'https://res.cloudinary.com/dkicolzh4/image/upload/v1758543464/avatar_usuario_qphlhg.jpg',
      intereses: ['Angular', 'TypeScript', 'JavaScript', 'React', 'Node.js'],
      activo: true
    };
  }

  alternarModoEdicion(): void {
    this.modoEdicion = !this.modoEdicion;
  }

  guardarCambios(): void {
    console.log('Guardando cambios del perfil...', this.usuarioPerfil);
    this.modoEdicion = false;
  }

  obtenerEstilosEstado(activo: boolean): { [key: string]: any } {
    return {
      color: activo ? '#27ae60' : '#e74c3c',
      background: activo ? '#d5f4e6' : '#fdf2f2',
      padding: '5px 15px',
      'border-radius': '20px',
      'font-size': '0.9rem',
      'font-weight': 'bold'
    };
  }

  obtenerClaseNivel(nivel: string): { [key: string]: boolean } {
    return {
      'etiqueta-nivel': true,
      'nivel-principiante': nivel === 'Principiante',
      'nivel-intermedio': nivel === 'Intermedio',
      'nivel-avanzado': nivel === 'Avanzado'
    };
  }
}