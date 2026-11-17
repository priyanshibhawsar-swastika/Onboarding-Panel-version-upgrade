import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HelpdeskRoutingModule } from './helpdesk-routing.module';
import { HelpdeskComponent } from './helpdesk.component';
import { PipesModule } from 'src/app/shared/pipes/pipes.module';
import { FormsModule } from '@angular/forms';
import {DataTableModule} from 'src/app/shared/modules/data-table/data-table.module';
import { MatToolbarModule } from '@angular/material/toolbar';

import {DialogModule, Dialog} from 'primeng/dialog';
import { NgxUiLoaderModule } from  'ngx-ui-loader';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
@NgModule({
  declarations: [HelpdeskComponent],
  imports: [
    CommonModule,
    HelpdeskRoutingModule,
    MatToolbarModule,
    FormsModule,
    DataTableModule,
    DialogModule,
    NgxUiLoaderModule,
    PipesModule,
    NgbModule,
    NgxUiLoaderModule,
    NgxPaginationModule
  ]
})
export class HelpdeskModule { }
