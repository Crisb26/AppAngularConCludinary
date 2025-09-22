import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appDirectivaSi]'
})
export class DirectivaSi {
  private condicionActual = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) { }

  @Input() set appDirectivaSi(condicion: boolean) {
    if (condicion && !this.condicionActual) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.condicionActual = true;
    } else if (!condicion && this.condicionActual) {
      this.viewContainer.clear();
      this.condicionActual = false;
    }
  }
}