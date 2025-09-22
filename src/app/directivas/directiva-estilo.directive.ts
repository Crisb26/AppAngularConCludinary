import { Directive, Input, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDirectivaEstilo]'
})
export class DirectivaEstilo {
  private estilosAnteriores: { [key: string]: string } = {};

  constructor(
    private elemento: ElementRef,
    private renderer: Renderer2
  ) { }

  @Input() set appDirectivaEstilo(estilos: { [key: string]: string | number | null }) {
    // Remover estilos anteriores
    Object.keys(this.estilosAnteriores).forEach(propiedad => {
      this.renderer.removeStyle(this.elemento.nativeElement, propiedad);
    });
    this.estilosAnteriores = {};

    if (estilos && typeof estilos === 'object') {
      Object.keys(estilos).forEach(propiedad => {
        const valor = estilos[propiedad];
        if (valor !== null && valor !== undefined) {
          const valorString = typeof valor === 'number' ? valor + 'px' : valor.toString();
          this.renderer.setStyle(this.elemento.nativeElement, propiedad, valorString);
          this.estilosAnteriores[propiedad] = valorString;
        }
      });
    }
  }
}