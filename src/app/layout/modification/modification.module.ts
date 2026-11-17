import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { ModificationRoutingModule } from './modification-routing.module';
import { ModificationComponent } from './modification.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { DataTableModule } from 'src/app/shared/modules/data-table/data-table.module';
import { DialogModule } from 'primeng/dialog';
import {NgxPaginationModule} from 'ngx-pagination';
import { NgxUiLoaderModule } from  'ngx-ui-loader';
import { ImageViewerModule } from '../../shared/modules/image-viewer/image-viewer.module';
import {PdfViewerModule} from 'ng2-pdf-viewer';
import {ScrollPanelModule} from 'primeng/scrollpanel';
@NgModule({
  providers :[DatePipe],
  declarations: [ModificationComponent],
  imports: [
    CommonModule,
    ModificationRoutingModule,
    MatToolbarModule,
    FormsModule,
    DataTableModule,
    DialogModule,
    MatButtonModule, MatCardModule,
     MatIconModule,
      MatTableModule,
      PdfViewerModule,
      ScrollPanelModule,
      MatFormFieldModule,
       MatDialogModule,
       MatInputModule,
       MatToolbarModule,
       MatSlideToggleModule,
       ReactiveFormsModule,
       NgxPaginationModule,
       NgxUiLoaderModule,
       ImageViewerModule
  ]
})
export class ModificationModule { }
