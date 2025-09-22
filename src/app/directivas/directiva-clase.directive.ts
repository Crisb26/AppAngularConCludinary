import { Directive, Input, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDirectivaClase]'
})
export class DirectivaClase {
  private clasesAnteriores: string[] = [];

  constructor(
    private elemento: ElementRef,
    private renderer: Renderer2
  ) { }

  @Input() set appDirectivaClase(clases: string | string[] | { [key: string]: boolean }) {
    // Remover clases anteriores
    this.clasesAnteriores.forEach(clase => {
      this.renderer.removeClass(this.elemento.nativeElement, clase);
    });
    this.clasesAnteriores = [];

    if (typeof clases === 'string') {
      // Si es string, separar por espacios
      const nuevasClases = clases.split(' ').filter(clase => clase.trim());
      nuevasClases.forEach(clase => {
        this.renderer.addClass(this.elemento.nativeElement, clase);
        this.clasesAnteriores.push(clase);
      });
    } else if (Array.isArray(clases)) {
      // Si es array
      clases.forEach(clase => {
        this.renderer.addClass(this.elemento.nativeElement, clase);
        this.clasesAnteriores.push(clase);
      });
    } else if (typeof clases === 'object' && clases !== null) {
      // Si es objeto con condiciones
      Object.keys(clases).forEach(clase => {
        if (clases[clase]) {
          this.renderer.addClass(this.elemento.nativeElement, clase);
          this.clasesAnteriores.push(clase);
        }
      });
    }
  }
}