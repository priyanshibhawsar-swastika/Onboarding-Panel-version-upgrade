import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { VerifyOtpComponent } from './verify-otp/verify-otp.component';
import { SetMpinComponent } from './set-mpin/set-mpin.component';
import { VerifyMpinComponent } from './verify-mpin/verify-mpin.component';
import {VerifyEmailComponent } from './verify-email/verify-email.component'
import { AuthGuard } from '../../core/guards/route-guards/auth.guard';

const routes: Routes = [
  {
    path:'',component:VerifyEmailComponent,
  },
  {
    path:'otp-verification',component:VerifyOtpComponent,
    canActivate: [AuthGuard]
  },
  {
    path:'set-mpin',component:SetMpinComponent,
   
  },
  {
    path:'verify-mpin',component:VerifyMpinComponent,
   
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuthenticationRoutingModule { }
