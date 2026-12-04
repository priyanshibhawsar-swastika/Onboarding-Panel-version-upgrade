import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EmaildetailComponent } from './emaildetail.component';

const routes: Routes = [
  {
    path: '',
    component: EmaildetailComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmaildetailRoutingModule { }
