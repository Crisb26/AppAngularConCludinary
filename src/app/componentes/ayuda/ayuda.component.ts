import { Component, OnInit } from '@angular/core';

export interface PreguntaFrecuente {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: string;
  expandida: boolean;
}

@Component({
  selector: 'app-ayuda',
  templateUrl: './ayuda.component.html',
  styleUrls: ['./ayuda.component.css']
})
export class AyudaComponent implements OnInit {
  preguntasFrecuentes: PreguntaFrecuente[] = [];
  tituloSeccion = 'Centro de Ayuda';
  categoriasFiltro: string[] = [];
  categoriaSeleccionada = 'Todas';

  constructor() { }

  ngOnInit(): void {
    this.cargarPreguntasFrecuentes();
    this.extraerCategorias();
  }

  private cargarPreguntasFrecuentes(): void {
    this.preguntasFrecuentes = [
      {
        id: 1,
        pregunta: '¿Cómo me inscribo a un curso?',
        respuesta: 'Para inscribirte a un curso, simplemente navega a la sección de Cursos, selecciona el curso que te interese y haz clic en el botón "Inscribirse". Luego sigue las instrucciones de pago.',
        categoria: 'Cursos',
        expandida: false
      },
      {
        id: 2,
        pregunta: '¿Puedo acceder a los cursos desde cualquier dispositivo?',
        respuesta: 'Sí, nuestra plataforma es completamente responsive y puedes acceder desde computadoras, tablets y móviles con cualquier navegador moderno.',
        categoria: 'Técnico',
        expandida: false
      },
      {
        id: 3,
        pregunta: '¿Ofrecen certificados al completar los cursos?',
        respuesta: 'Sí, al completar exitosamente un curso recibirás un certificado digital que podrás descargar y compartir en tus redes profesionales.',
        categoria: 'Certificados',
        expandida: false
      },
      {
        id: 4,
        pregunta: '¿Cuál es la política de reembolso?',
        respuesta: 'Ofrecemos una garantía de 30 días. Si no estás satisfecho con el curso, puedes solicitar un reembolso completo dentro de los primeros 30 días.',
        categoria: 'Pagos',
        expandida: false
      },
      {
        id: 5,
        pregunta: '¿Hay soporte técnico disponible?',
        respuesta: 'Sí, nuestro equipo de soporte técnico está disponible 24/7 a través del chat en vivo, email y teléfono para ayudarte con cualquier problema.',
        categoria: 'Soporte',
        expandida: false
      },
      {
        id: 6,
        pregunta: '¿Los cursos tienen fecha de expiración?',
        respuesta: 'No, una vez que te inscribes a un curso, tendrás acceso de por vida al contenido, incluyendo futuras actualizaciones.',
        categoria: 'Cursos',
        expandida: false
      },
      {
        id: 7,
        pregunta: '¿Cómo contacto con un instructor?',
        respuesta: 'Puedes contactar con los instructores a través del sistema de mensajería interno del curso o participar en las sesiones de Q&A programadas.',
        categoria: 'Soporte',
        expandida: false
      },
      {
        id: 8,
        pregunta: '¿Qué métodos de pago aceptan?',
        respuesta: 'Aceptamos tarjetas de crédito y débito (Visa, Mastercard), PayPal, transferencias bancarias y pagos mediante PSE.',
        categoria: 'Pagos',
        expandida: false
      }
    ];
  }

  private extraerCategorias(): void {
    const categorias = new Set(this.preguntasFrecuentes.map(p => p.categoria));
    this.categoriasFiltro = ['Todas', ...Array.from(categorias)];
  }

  alternarPregunta(pregunta: PreguntaFrecuente): void {
    pregunta.expandida = !pregunta.expandida;
  }

  cambiarCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
  }

  get preguntasFiltradas(): PreguntaFrecuente[] {
    if (this.categoriaSeleccionada === 'Todas') {
      return this.preguntasFrecuentes;
    }
    return this.preguntasFrecuentes.filter(p => p.categoria === this.categoriaSeleccionada);
  }

  obtenerClaseBotonCategoria(categoria: string): { [key: string]: boolean } {
    return {
      'boton-categoria': true,
      'categoria-activa': categoria === this.categoriaSeleccionada
    };
  }

  obtenerEstilosPregunta(expandida: boolean): { [key: string]: any } {
    return {
      'max-height': expandida ? '200px' : '0',
      'opacity': expandida ? '1' : '0',
      'padding': expandida ? '1rem' : '0 1rem'
    };
  }
}