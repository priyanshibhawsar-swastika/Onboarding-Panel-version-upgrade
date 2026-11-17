import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './shared/guard/auth.guard';
import { AuthCustomerGuard } from './shared/auth-customer.guard';

const routes: Routes = [
    {
        path: 'ekyc',
        loadChildren: () => import('./layout/layout.module').then(m => m.LayoutModule),
        canActivate: [AuthGuard]
    },
    {
        path: '',
        loadChildren: () => import('./layout/layout.module').then(m => m.LayoutModule),
        canActivate: [AuthGuard]
    },
    
    /*
            ********************2FA AUTHENTICATION FLOW********************
    */
    {
        path: 'ekyc/login',
        loadChildren: () => import('./authentication/authentication.module').then(m => m.AuthenticationModule) //'./authentication/authentication.module#AuthenticationModule'
    },
    
    {
        path: 'yourdetail',
        loadChildren: () => import('./emaildetail/emaildetail.module').then(m => m.EmaildetailModule),// './emaildetail/emaildetail.module#EmaildetailModule'
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
    providers: [AuthGuard, AuthCustomerGuard]
})
export class AppRoutingModule { }

