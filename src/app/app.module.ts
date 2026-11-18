
import { OverlayModule } from '@angular/cdk/overlay';
import { NgModule } from '@angular/core';
// @ts-ignore
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient, HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SortPipe } from './sort.pipe';
// @ts-ignore
import {MatDialogModule} from '@angular/material/dialog';
import {NgxPaginationModule} from 'ngx-pagination';
import { NgxUiLoaderModule } from 'ngx-ui-loader';

import {NgbModule} from '@ng-bootstrap/ng-bootstrap';

import { HttpTokenInterceptorService } from './building-blocks/interceptor/http-token-interceptor.service';
import { ApiPrifixInterceptorService } from './building-blocks/interceptor/api-prifix-interceptor.service';

import { environment } from '../environments/environment';
import { ToastrModule } from 'ngx-toastr';
import { ServiceWorkerModule } from '@angular/service-worker';
// AoT requires an exported function for factories
export const createTranslateLoader = (http: HttpClient) => {   
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
};

@NgModule({ declarations: [AppComponent, SortPipe],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        OverlayModule,
        FormsModule,
        NgxUiLoaderModule,
        ReactiveFormsModule,
        MatButtonToggleModule,
        MatDialogModule,
        NgxPaginationModule,
        NgbModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: createTranslateLoader,
                deps: [HttpClient]
            }
        }),
        ToastrModule.forRoot(),
        ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production })], providers: [
        { provide: HTTP_INTERCEPTORS, useClass: HttpTokenInterceptorService, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: ApiPrifixInterceptorService, multi: true },
        provideHttpClient(withInterceptorsFromDi()),
    ] })
export class AppModule {}
