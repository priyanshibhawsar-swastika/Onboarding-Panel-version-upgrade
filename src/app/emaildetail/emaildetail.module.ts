import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmaildetailRoutingModule } from './emaildetail-routing.module';
import { EmaildetailComponent } from './emaildetail.component';

@NgModule({
  declarations: [EmaildetailComponent],
  imports: [
    CommonModule,
    EmaildetailRoutingModule
  ]
})
export class EmaildetailModule { }
