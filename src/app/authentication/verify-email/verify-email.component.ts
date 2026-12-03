import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { environment } from 'src/environments/environment';
import { v1 as uuidv1 } from 'uuid';

@Component({
    selector: 'app-verify-email',
    templateUrl: './verify-email.component.html',
    styleUrls: ['./verify-email.component.scss'],
    standalone: false
})
export class VerifyEmailComponent implements OnInit {
  baseURL = environment.jarvisBaseURL;
  loginForm: FormGroup;
  loading: boolean = false;
  webDetails: any = {
    ip_address: localStorage.getItem('IP_ADD'),
    device_id: uuidv1(),
    browser_name: this.detectBrowserName(),
    web_unique_id: uuidv1(),
  };
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private toaster: ToastrService,
    private CRS : CommonRequestService,
    private REQ : RequestEnumService
  ) { 
    if (localStorage.getItem("isLoggedin") && localStorage.getItem("userDept")) {
      this.router.navigate(['ekyc'])
    }
    }

  ngOnInit() {
    /**Implement for poptin */
    let scriptEle = document.createElement("script");
    scriptEle.setAttribute("src", "https://cdn.popt.in/pixel.js?id=4cb2d5671dd9a");
    document.head.appendChild(scriptEle);
    
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$")]],
    })
    localStorage.removeItem("verifyMobile")
    localStorage.removeItem("verifyOtp")
  }

  /** Get login form controls */
  get mf() {
    return this.loginForm.controls; 
  }



  /** Writing condition to get current machine browser name*/
  detectBrowserName() {
    const agent = window.navigator.userAgent.toLowerCase();
    switch (true) {
      case agent.indexOf('edge') > -1:
        return 'edge';
      case agent.indexOf('opr') > -1 && !!(<any>window).opr:
        return 'opera';
      case agent.indexOf('chrome') > -1 && !!(<any>window).chrome:
        return 'chrome';
      case agent.indexOf('trident') > -1:
        return 'ie';
      case agent.indexOf('firefox') > -1:
        return 'firefox';
      case agent.indexOf('safari') > -1:
        return 'safari';
      default:
        return 'other';
    }
  }

  /** API to get access token API */
  getAPIAccessToken() {
    if (this.loginForm.valid) {
      this.loading = true;
      localStorage.removeItem("IsTotpEnable");
      const params = {
        "AccessKey": environment.accessKey,
        "AccessSecret": environment.SecretKey,
        "GenerationSource": "ONBOARDING",
        "IPAddress": this.webDetails.ip_address,
        "IMEINumber": "",
        "AppVersion": "Web_1.0",
        "DeviceId": this.webDetails.device_id,
        "DeviceVersion": "",
        "BrowserName": this.webDetails.browser_name,
        "WebUniqueId": this.webDetails.device_id
      };
      this.http.post(this.REQ.GET_API_ACCESSKEY, this.CRS.setJarvisParam(params)).subscribe((response: any) => {
        this.generateOTP(response.result.data.apiAccessKey,this.loginForm.value.email)
        this.CRS.encryptService('logoutKey', response.result.data.apiAccessKey);
        
      }, (error: any) => {
        console.log(error);
        this.loading = false
      });
    }
  }

  /** API to generate OTP */
  generateOTP(key,email) {
    const param = {
      "employeeEmail": email,
      "isResetMPIN": localStorage.getItem('IsResetMPIN') ? true : false,
      "apiAccessKey": key,
      "generationSource": "ONBOARDING"
    }
    this.http.post(this.REQ.GENERATE_OTP_GENERATEOTP, this.CRS.setJarvisParam(param)).subscribe((res: any) => {
      this.loading = false;
      const isTotpEnabled = res.result.data.isTotpEnable;
      this.toaster.success("OTP generated and sent successfully");
      this.loginForm.reset();
      this.CRS.encryptService("userEmail", email);
      // this.CRS.encryptService("successMessage",res.result.responseMessage)
      this.CRS.encryptService("ApiAccessKey", key);
      this.CRS.encryptService("IsTotpEnable", isTotpEnabled ? "true" : "false");
      this.router.navigate(['ekyc/login/otp-verification'])
      this.CRS.encryptService("verifyMobile",'true')
    }, (error: any) => {
      this.loading = false
      let data = error.error
      this.toaster.error(data.responseException.exceptionMessage);
      this.loading = false
    });
  }

}
