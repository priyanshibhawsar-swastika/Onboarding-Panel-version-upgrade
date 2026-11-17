import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MasterUserRoutingModule } from './master-user-routing.module';
import { MasterUserComponent } from './master-user.component';
import { PipesModule } from 'src/app/shared/pipes/pipes.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import {NgxPaginationModule} from 'ngx-pagination';

@NgModule({
  declarations: [MasterUserComponent],
  imports: [
    CommonModule,
    MasterUserRoutingModule,
    PipesModule,
    FormsModule,
    DialogModule,   
    NgbModule,
    NgxUiLoaderModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ]
})
export class MasterUserModule { }
