import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/route-guards/auth.guard';
import { AuthCustomerGuard } from './core/guards/route-guards/auth-customer.guard';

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
        loadChildren: () => import('./features/authentication/authentication.module').then(m => m.AuthenticationModule)
    },
    
    {
        path: 'yourdetail',
        loadChildren: () => import('./features/email-detail/emaildetail.module').then(m => m.EmaildetailModule),
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
    providers: [AuthGuard, AuthCustomerGuard]
})
export class AppRoutingModule { }

