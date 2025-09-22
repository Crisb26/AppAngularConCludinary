import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appDirectivaPara]'
})
export class DirectivaPara {
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) { }

  @Input() set appDirectivaParaDe(coleccion: any[]) {
    this.viewContainer.clear();
    if (coleccion) {
      coleccion.forEach((item, indice) => {
        this.viewContainer.createEmbeddedView(this.templateRef, {
          $implicit: item,
          index: indice
        });
      });
    }
  }
}