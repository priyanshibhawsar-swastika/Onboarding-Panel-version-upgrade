import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { UserAdminComponent } from './user-admin.component';
import { UserAdminRoutingModule } from './user-admin-routing.module';
import { PipesModule } from 'src/app/shared/pipes/pipes.module';
import {DialogModule, Dialog} from 'primeng/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
// import {MatslideToggleModule} from '@angular/material/button-toggle';
import {NgxPaginationModule} from 'ngx-pagination';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { DataTableModule } from 'src/app/shared/modules/data-table/data-table.module';
@NgModule({
  imports: [
    CommonModule,
    UserAdminRoutingModule,
    PipesModule,
    FormsModule,
    DialogModule,
    MatButtonModule, MatCardModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatDialogModule,
    MatInputModule,
    MatToolbarModule,
    MatSlideToggleModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    DataTableModule
  ],
  declarations: [UserAdminComponent,
    ],
    providers: [
       DatePipe
     ],
})
export class UserAdminModule { }
