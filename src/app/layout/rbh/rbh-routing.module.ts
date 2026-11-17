import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RBHComponent } from './rbh.component';

const routes: Routes = [
  {
      path: '',
      component: RBHComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RBHRoutingModule { }
