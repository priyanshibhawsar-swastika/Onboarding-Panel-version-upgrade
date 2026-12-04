import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MasterUserComponent } from './master-user.component';

const routes: Routes = [
  {
      path: '',
      component: MasterUserComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasterUserRoutingModule { }
