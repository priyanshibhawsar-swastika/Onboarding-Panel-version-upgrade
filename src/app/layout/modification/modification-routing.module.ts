import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';
import { ModificationComponent } from './modification.component';

const routes: Routes = [
  {
    path: '',
    component: ModificationComponent
}
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class ModificationRoutingModule { }
