import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout.component';
import { RemarkPageComponent } from '../features/remark-page/remark-page.component';
import { SettingsComponent } from '../features/settings/settings.component';
import { TeleverificationscreenComponent } from '../features/televerification/televerificationscreen.component';
import { PanStatusComponent } from '../features/pan-status/pan-status.component';

const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboard',
                loadChildren: () => import('../features/dashboard/dashboard.module').then(m => m.DashboardModule)
            },
            {
                path: 'admin',
                loadChildren: () => import('../features/user-admin/user-admin.module').then(m => m.UserAdminModule)
            },
            {
                path: 'helpdesk',
                loadChildren: () => import('../features/helpdesk/helpdesk.module').then(m => m.HelpdeskModule)
            },
            {
                path: 'auditor',
                loadChildren: () => import('../features/auditor/auditor.module').then(m => m.AuditorModule)
            },
            {
                path: 'backoffice',
                loadChildren: () => import('../features/backoffice/backoffice-route.module').then(m => m.BackofficeRouteModule)
            },
            {
                path: 'modification',
                loadChildren: () => import('../features/modification/modification.module').then(m => m.ModificationModule)
            },
            {
                path: 'payments',
                loadChildren: () => import('../features/payments/payments.module').then(m => m.PaymentsModule)
            },
            {
                path: 'RBH',
                loadChildren: () => import('../features/rbh/rbh.module').then(m => m.RBHModule)
            },
            {
                path: 'BM',
                loadChildren: () => import('../features/bm/bm.module').then(m => m.BmModule)
            },
            {
                path: 'master-user',
                loadChildren: () => import('../features/master-user/master-user.module').then(m => m.MasterUserModule)
            },
            {
                path: 'remarks',
                component: RemarkPageComponent
            },
            {
                path: 'settings',
                component: SettingsComponent
            },
            {
                path: 'televerification',
                component: TeleverificationscreenComponent
            },
            {
                path: 'pan-status',
                component: PanStatusComponent
            }
        ]
        
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class LayoutRoutingModule { }
