import { CommonModule, DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { TranslateModule } from '@ngx-translate/core';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { LayoutRoutingModule } from './layout-routing.module';
import { LayoutComponent } from './layout.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LeadsComponent } from '../features/leads/leads.component';
import { RemarkPageComponent } from '../features/remark-page/remark-page.component';
import { SettingsComponent } from '../features/settings/settings.component';
import { SingnalRService } from '../core/services/singnal-r.service';
import { TeleverificationscreenComponent } from '../features/televerification/televerificationscreen.component';
import { GlobalStageArrayService } from '../shared/services/globalservice';
import { TableModule } from 'primeng/table';
import { DataTableModule } from 'src/app/shared/modules/data-table/data-table.module';
import { DialogModule, Dialog } from 'primeng/dialog';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import { ImageViewerModule } from '../shared/modules/image-viewer/image-viewer.module';
import { PanStatusComponent } from '../features/pan-status/pan-status.component';


@NgModule({
    imports: [
        CommonModule,
        LayoutRoutingModule,
        MatToolbarModule,
        NgxUiLoaderModule,
        MatButtonModule,
        MatSidenavModule,
        MatIconModule,
        MatInputModule,
        MatMenuModule,
        MatListModule,
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        TableModule,
        DataTableModule,
        DialogModule,
        NgbModule,
        ImageViewerModule,
    ],
    declarations: [
        LayoutComponent,
        SidebarComponent,
        LeadsComponent,
        // SearchPipe,
        RemarkPageComponent,
        SettingsComponent,
        TeleverificationscreenComponent,
        PanStatusComponent,

    ],
    providers: [
        SingnalRService,
        GlobalStageArrayService,
        DatePipe
    ]
})
export class LayoutModule { }
