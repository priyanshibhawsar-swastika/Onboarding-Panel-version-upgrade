import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';

@Component({
    selector: 'app-settings',
    templateUrl: './settings.component.html',
    styleUrls: ['./settings.component.scss'],
    standalone: false
})
export class SettingsComponent implements OnInit {
  totpQrCode = '';
  totpLoading = false;
  constructor(
    private route:Router,
    private Authentication:AuthenticationService,
    private CRS:CommonRequestService,
    private toaster: ToastrService,
    private REQ : RequestEnumService,
    private http: HttpClient) { }
userDetails;
  get userInitial(): string {
    const userName = this.userDetails && typeof this.userDetails.userName === 'string'
      ? this.userDetails.userName.trim()
      : '';

    return userName ? userName.charAt(0).toUpperCase() : '';
  }
  ngOnInit() {
    this.userDetails = this.CRS.decryptService('userDetail',true); 
    this.setupTotp();
  }
  resetPassword(){
    this.route.navigate(['ekyc/reset_password']);
  }

  setupTotp(): void {
    this.totpLoading = true;
    const employeeEmail = this.Authentication.getValue('userEmail', false);
    const apiAccessKey = this.Authentication.getValue('ApiAccessKey', false);

    if (!employeeEmail || !apiAccessKey) {
      this.totpLoading = false;
      this.toaster.error('Unable to set up TOTP because account authentication details are missing.');
      return;
    }

    this.http.post(this.REQ.TOTP, this.CRS.setJarvisParam({
      EmployeeEmail: employeeEmail,
      ApiAccessKey: apiAccessKey,
      GenerationSource: 'WEB'
    })).subscribe((response: any) => {
      const data = response && response.result && response.result.data;
      if (response && response.isError !== true && data &&
        typeof data.totpqrCode === 'string' && data.totpqrCode.indexOf('data:image/') === 0) {
        this.totpQrCode = data.totpqrCode;
        this.totpLoading = false;
        return;
      }

      this.totpLoading = false;
      const message = response && response.result && response.result.responseMessage;
      this.toaster.error(message || 'Authenticator QR code was not returned.');
    }, (error: any) => {
      this.totpLoading = false;
      const errorResponse = error && error.error;
      const message = errorResponse && errorResponse.responseException &&
        errorResponse.responseException.exceptionMessage;
      this.toaster.error(message || (errorResponse && errorResponse.message) || 'Unable to set up TOTP.');
    });
  }

}
