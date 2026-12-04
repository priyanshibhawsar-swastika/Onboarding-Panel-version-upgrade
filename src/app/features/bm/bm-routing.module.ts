import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BmComponent } from './bm.component';

const routes: Routes = [
  {
    path: '',
    component: BmComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BmRoutingModule { }
