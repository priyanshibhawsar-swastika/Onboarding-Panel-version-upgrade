import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthenticationRoutingModule } from './authentication-routing.module';
import { VerifyEmailComponent } from './verify-email/verify-email.component';
import { VerifyOtpComponent } from './verify-otp/verify-otp.component';
import { VerifyMpinComponent } from './verify-mpin/verify-mpin.component';
import { SetMpinComponent } from './set-mpin/set-mpin.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { DisableCopyPasteDirective } from '../../shared/directive/disable-copy-paste.directive'

@NgModule({
  declarations: [VerifyEmailComponent, VerifyOtpComponent, VerifyMpinComponent, SetMpinComponent, DisableCopyPasteDirective],
  imports: [
    CommonModule,
    AuthenticationRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DialogModule
  ]
})
export class AuthenticationModule { }
