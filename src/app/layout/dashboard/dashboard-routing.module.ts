import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { PanComponent } from './pan/pan.component';
import { BasicDetailsComponent } from './basic-details/basic-details.component';
import { AddressComponent } from './address/address.component';
import { RegulatoryComponent } from './regulatory/regulatory.component';
import { SegmentsComponent } from './segments/segments.component';
import { UploadDocComponent } from './upload-doc/upload-doc.component';
import { ReviewComponent } from './review/review.component';
import { ContactDetailsComponent } from './contact-details/contact-details.component';



const routes: Routes = [
    {
        path: '',
        component: DashboardComponent,

        children:[
            {
                path:'contact',
                component: ContactDetailsComponent
              },
            {
              path:'pan',
              component: PanComponent
            },
            {
              path:'basic',
              component: BasicDetailsComponent
            },
            {
              path:'address',
              component: AddressComponent
            },
            {
              path:'regulatory',
              component: RegulatoryComponent
            },
            {
              path:'segment',
              component: SegmentsComponent
            },
            {
              path:'document',
              component: UploadDocComponent
            },
            {
              path:'review',
              component: ReviewComponent
            }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DashboardRoutingModule {}
