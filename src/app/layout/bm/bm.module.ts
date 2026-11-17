import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BmRoutingModule } from './bm-routing.module';
import { BmComponent } from './bm.component';
import { PipesModule } from 'src/app/shared/pipes/pipes.module';
import { FormsModule } from '@angular/forms';
import { DataTableModule } from 'src/app/shared/modules/data-table/data-table.module';
import { DialogModule } from 'primeng/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxUiLoaderModule } from 'ngx-ui-loader';

@NgModule({
  declarations: [BmComponent],
  imports: [
    CommonModule,
    BmRoutingModule,
    PipesModule,
    FormsModule,
    DataTableModule,
    DialogModule,
    MatButtonModule, MatCardModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatDialogModule,
    MatInputModule,
    MatToolbarModule,
    MatSlideToggleModule,
    NgbModule,
    NgxUiLoaderModule
  ]
})
export class BmModule { }
