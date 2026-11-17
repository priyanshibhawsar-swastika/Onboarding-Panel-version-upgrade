import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StatModule } from '../../shared/modules/stat/stat.module';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { FormLayoutComponent } from './form-layout/form-layout.component';
import { ContactDetailsComponent } from './contact-details/contact-details.component';
import { FormDescComponent } from './form-desc/form-desc.component';
import { FilterComponent } from './filter/filter.component';
import { PanComponent } from './pan/pan.component';
import { BasicDetailsComponent } from './basic-details/basic-details.component';
import { SearchPipe } from './search.pipe';
import { OrderByPipe } from './order-by.pipe';
import { AddressComponent } from './address/address.component';
import { RegulatoryComponent } from './regulatory/regulatory.component';
import { SegmentsComponent } from './segments/segments.component';
import { UploadDocComponent } from './upload-doc/upload-doc.component';
import { BrokrageComponent } from './brokrage/brokrage.component';
import { RemarkComponent } from './remark/remark.component';
import { ReviewComponent } from './review/review.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AdditionalDetailComponent } from './additional-detail/additional-detail.component';
import { TeleverificationComponent } from './televerification/televerification.component';
import { AccessPermissionDirective } from '../../shared/directive/access-permission.directive';
import { DataTableModule } from 'src/app/shared/modules/data-table/data-table.module';
import { DialogModule, Dialog } from 'primeng/dialog';
import { AccordionModule } from 'primeng/accordion';
import { ScrollToModule } from '../../shared/modules/scroll-to/scroll-to.module';
import { PdfViewerModule } from 'ng2-pdf-viewer';
// import { ImageViewerModule } from "ngx-image-viewer";
import { ImageViewerModule } from '../../shared/modules/image-viewer/image-viewer.module';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import { NgxPaginationModule } from 'ngx-pagination';
import { HttpTokenInterceptorService } from 'src/app/building-blocks/interceptor/http-token-interceptor.service';
import { ApiPrifixInterceptorService } from 'src/app/building-blocks/interceptor/api-prifix-interceptor.service';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { GuardianAddressComponent } from './guardian-address/guardian-address.component';
import { GuardianPanComponent } from './guardian-pan/guardian-pan.component';
import { GuardianDetailsComponent } from './guardian-details/guardian-details.component';
// import { NgbdCarouselNavigation } from './carousel-navigation';
@NgModule({
    imports: [
        CommonModule,
        MatToolbarModule,
        DashboardRoutingModule,
        MatGridListModule,
        StatModule,
        MatCardModule,
        MatCardModule,
        MatTableModule,
        MatButtonModule,
        MatIconModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        DataTableModule,
        MatFormFieldModule,
        MatDialogModule,
        MatInputModule,
        DialogModule,
        AccordionModule,
        PdfViewerModule,
        ScrollToModule,
        ImageViewerModule,
        NgxUiLoaderModule,
        NgxPaginationModule
    ],
    declarations: [
        DashboardComponent,
        FormLayoutComponent,
        ContactDetailsComponent,
        FormDescComponent,
        FilterComponent,
        PanComponent,
        BasicDetailsComponent,
        SearchPipe,
        OrderByPipe,
        AddressComponent,
        RegulatoryComponent,
        SegmentsComponent,
        UploadDocComponent,
        BrokrageComponent,
        RemarkComponent,
        ReviewComponent,
        AdditionalDetailComponent,
        TeleverificationComponent,
        AccessPermissionDirective,
        GuardianAddressComponent,
        GuardianPanComponent,
        GuardianDetailsComponent
    ],
    providers: [
        {provide: HTTP_INTERCEPTORS, useClass: HttpTokenInterceptorService, multi: true},
        {provide: HTTP_INTERCEPTORS, useClass: ApiPrifixInterceptorService, multi: true},
    ]

})
export class DashboardModule { }
