import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout.component';
import { RemarkPageComponent } from './remark-page/remark-page.component';
import { SettingsComponent } from './settings/settings.component';
import { TeleverificationscreenComponent } from './televerificationscreen/televerificationscreen.component';
import { PanStatusComponent } from './pan-status/pan-status.component';

const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboard',
                loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
            },
            {
                path: 'admin',
                loadChildren: () => import('./user-admin/user-admin.module').then(m => m.UserAdminModule)
            },
            {
                path: 'helpdesk',
                loadChildren: () => import('./helpdesk/helpdesk.module').then(m => m.HelpdeskModule)
            },
            {
                path: 'auditor',
                loadChildren: () => import('./auditor/auditor.module').then(m => m.AuditorModule)
            },
            {
                path: 'backoffice',
                loadChildren: () => import('./backoffice/backoffice-route.module').then(m => m.BackofficeRouteModule)
            },
            {
                path: 'modification',
                loadChildren: () => import('./modification/modification.module').then(m => m.ModificationModule)
            },
            {
                path: 'payments',
                loadChildren: () => import('./payments/payments.module').then(m => m.PaymentsModule)
            },
            {
                path: 'RBH',
                loadChildren: () => import('./rbh/rbh.module').then(m => m.RBHModule)
            },
            {
                path: 'BM',
                loadChildren: () => import('./bm/bm.module').then(m => m.BmModule)
            },
            {
                path: 'master-user',
                loadChildren: () => import('./master-user/master-user.module').then(m => m.MasterUserModule)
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
