 import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditorRoutingModule } from './auditor-routing.module';
import { AuditorComponent } from './auditor.component';
import { PipesModule } from 'src/app/shared/pipes/pipes.module';
import { FormsModule } from '@angular/forms';
import {DataTableModule} from 'src/app/shared/modules/data-table/data-table.module';
import {DialogModule, Dialog} from 'primeng/dialog';
import { NgxUiLoaderModule } from  'ngx-ui-loader';
import {NgxPaginationModule} from 'ngx-pagination';
import { ImageViewerModule } from '../../shared/modules/image-viewer/image-viewer.module';
import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { MatToolbarModule } from '@angular/material/toolbar';
@NgModule({
  imports: [
    CommonModule,
    AuditorRoutingModule,
    PipesModule,
    FormsModule,
    DataTableModule,
    DialogModule,
    NgxUiLoaderModule,
    NgxPaginationModule,
    ImageViewerModule,
    NgxDocViewerModule,
    MatToolbarModule
  ],
  declarations: [AuditorComponent]
})
export class AuditorModule { }
