import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DirectivaSi } from './directiva-si.directive';
import { DirectivaPara } from './directiva-para.directive';
import { DirectivaClase } from './directiva-clase.directive';
import { DirectivaEstilo } from './directiva-estilo.directive';

@NgModule({
  declarations: [
    DirectivaSi,
    DirectivaPara,
    DirectivaClase,
    DirectivaEstilo
  ],
  imports: [
    CommonModule
  ],
  exports: [
    DirectivaSi,
    DirectivaPara,
    DirectivaClase,
    DirectivaEstilo
  ]
})
export class DirectivasModule { }