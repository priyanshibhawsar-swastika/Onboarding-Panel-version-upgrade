import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {NgxUiLoaderModule} from 'ngx-ui-loader';
import {BackofficeRouteRoutingModule} from './backoffice-route-routing.module';
import {BackofficeComponent} from './backoffice.component';
import {FormsModule} from '@angular/forms';
import {MatTabsModule} from '@angular/material/tabs';
import {NgxPaginationModule} from 'ngx-pagination';

@NgModule({
    declarations: [BackofficeComponent],
    imports: [
        CommonModule,
        BackofficeRouteRoutingModule,
        FormsModule,
        NgxUiLoaderModule,
        MatTabsModule,
        NgxPaginationModule
    ]
})
export class BackofficeRouteModule {
}
