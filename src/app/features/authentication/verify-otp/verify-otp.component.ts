import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-verify-otp',
    templateUrl: './verify-otp.component.html',
    styleUrls: ['./verify-otp.component.scss'],
    standalone: false
})
export class VerifyOtpComponent implements OnInit {
  baseURL = environment.jarvisBaseURL;
  verifyOTPForm : FormGroup;
  displayMobileNumber: string = this.CRS.decryptService("userEmail",false);
  countDown: number = 60;
  loading:boolean;
  downloadTimer: any;
  verifyMsg: any;
  resendLoad: boolean;
  useAuthenticatorOtp = false;
  isTotpEnabled = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private toaster: ToastrService,
    private CRS:CommonRequestService,
    private REQ : RequestEnumService
  ) { }

  ngOnInit() {
    this.setCountdown();
    this.verifyOTPForm = this.formBuilder.group({
      digit_1: ['',[Validators.required,Validators.maxLength(1)]],
      digit_2: ['',[Validators.required,Validators.maxLength(1)]],
      digit_3: ['',[Validators.required,Validators.maxLength(1)]],
      digit_4: ['',[Validators.required,Validators.maxLength(1)]],
      digit_5: ['',[Validators.required,Validators.maxLength(1)]],
      digit_6: ['',[Validators.required,Validators.maxLength(1)]],
    })

    setTimeout(() => {
      document.getElementById('digit_1').focus();
    }, 10);
    localStorage.removeItem("verifyMobile")
    this.verifyMsg = this.CRS.decryptService("successMessage",false)
    this.isTotpEnabled = this.CRS.decryptService("IsTotpEnable", false) === "true";

  }

    /** Managing key tab action basis of key code */
    keytab(event: any, maxLength: any, fieldType: any) {
      let nextInput = event.srcElement.nextElementSibling; // get the sibling element
      let prevInput = event.srcElement.previousSibling;
      const input = event.target as HTMLInputElement;
      const inputValue = input.value;
      const numericValue = inputValue.replace(/\D/g, ''); // Remove non-numeric characters
      const target = event.target || event.srcElement;
      const maxl = target.maxLength;
      if (event.code === 'Backspace' && event.target.value === '' && fieldType != 'First') {
        // Focus on the previous field
        prevInput.focus();
        prevInput.select();
      }
  
      if (nextInput == null || maxl > target.value.length) {  // check the maxLength from here
        return;
      } else {
       // this.verifyOTPForm.get(controlName)?.setValue(numericValue);
        nextInput.focus();
        nextInput.select();
      }   // focus if not null
    }


    //implement for select current field
    selectField(event: any){
      const input = event.target as HTMLInputElement;
      //@ts-ignore
      document.getElementById(input.id).select();
    }

    //implement for verify OTP
    verifyOTP(){
      if(this.verifyOTPForm.valid){
        const OTP = this.verifyOTPForm.value.digit_1 + this.verifyOTPForm.value.digit_2 +
        this.verifyOTPForm.value.digit_3 +
        this.verifyOTPForm.value.digit_4 + this.verifyOTPForm.value.digit_5 +
        this.verifyOTPForm.value.digit_6;
        this.loading = true;
        if (this.useAuthenticatorOtp) {
          this.verifyAuthenticatorOtp(OTP);
          return;
        }
        const params = {
          'employeeEmail': this.CRS.decryptService("userEmail",false),
          "otp": OTP,
          "apiAccessKey" : this.CRS.decryptService("ApiAccessKey", false)
        };
        this.http.post(this.REQ.VERIF_YOTP, 
          this.CRS.setJarvisParam(params)).subscribe((res: any) => {
          this.loading = false
          localStorage.setItem("verifyOtp",'true')
          localStorage.removeItem('IsResetMPIN');
          if(res.result.data.nextStep == "Verify MPIN"){
            this.router.navigate(['ekyc/login/verify-mpin'])
          }
          else{
            this.router.navigate(['ekyc/login/set-mpin'])
          }
          
        }, (error) => {
          this.verifyOTPForm.reset();
          setTimeout(() => {
            document.getElementById('digit_1').focus();
          }, 10);
          this.loading = false;
          let data = error.error
          this.toaster.error(data.responseException.exceptionMessage);
        });
  
      }
      else{
        this.loading = false
      }
    }

    private verifyAuthenticatorOtp(code: string): void {
      const email = this.CRS.decryptService('userEmail', false);
      const apiAccessKey = this.CRS.decryptService('ApiAccessKey', false);
      const params = {
        EmployeeEmail: email,
        TOTP: code,
        ApiAccessKey: apiAccessKey
      };

      this.http.post(this.REQ.VERIFY_TOTP, this.CRS.setJarvisParam(params)).subscribe((response: any) => {
        const data = response && response.result && response.result.data;
        if (!data || response.isError === true) {
          this.loading = false;
          this.toaster.error(
            response && response.result && response.result.responseMessage
              ? response.result.responseMessage
              : 'The authenticator code was not accepted.'
          );
          this.verifyOTPForm.reset();
          return;
        }

        localStorage.setItem('verifyOtp', 'true');
        localStorage.removeItem('IsResetMPIN');
        this.loading = false;
        this.toaster.success(
          response.result.responseMessage || data.responseMessage || 'Authenticator code verified.'
        );
        if (data.nextStep === 'Verify MPIN') {
          this.router.navigate(['ekyc/login/verify-mpin']);
        } else {
          this.router.navigate(['ekyc/login/set-mpin']);
        }
      }, (error: any) => {
        this.loading = false;
        this.verifyOTPForm.reset();
        setTimeout(() => {
          document.getElementById('digit_1').focus();
        }, 10);
        this.showError(error, 'Unable to verify the authenticator code.');
      });
    }

    private showError(error: any, fallback: string): void {
      const response = error && error.error;
      const message = response && response.responseException &&
        response.responseException.exceptionMessage;
      this.toaster.error(message || (response && response.message) || fallback);
    }

      /** API to generate OTP */
  resendOTP() {
    this.resendLoad = true;
    this.verifyOTPForm.reset()
    
    const param = {
      "employeeEmail": this.CRS.decryptService("userEmail",false),
      "isResetMPIN": this.CRS.decryptService('IsResetMPIN', true) ? true : false,
      "apiAccessKey": this.CRS.decryptService("ApiAccessKey", false),
      "generationSource": "ONBOARDING"
    }
    this.http.post(this.REQ.GENERATE_OTP_GENERATEOTP, this.CRS.setJarvisParam(param)).subscribe((res: any) => {
      this.toaster.success("OTP generated and sent successfully");
      this.setCountdown();
      setTimeout(()=>{
        this.resendLoad = false;
      }, 1000)
      setTimeout(() => {
        document.getElementById('digit_1').focus();
      }, 10);
    }, (error: any) => {
      let data = error.error
      this.toaster.error(data.responseException.exceptionMessage);
      this.resendLoad = false;
    });
  }


      /**
   * We are using setCountdown function for start otp coundown in this function we set 60 sec timelimit for
   * enable resend otp button visible
   */
  setCountdown() {
    let timeLeft = 60;
    clearInterval(this.downloadTimer);
    this.downloadTimer = setInterval(() => {
      if (timeLeft <= 0) {
        clearInterval(this.downloadTimer);
        this.countDown = 0;
      } else {
        this.countDown = timeLeft;
      }
      timeLeft -= 1;
    }, 1000);
  }

  //implement for past otp
  onPaste(event: ClipboardEvent, index: number): void {
    event.preventDefault();
    const clipboardData = event.clipboardData;
    if (clipboardData) {
      const pastedText = clipboardData.getData('text').trim().substring(0, 6); // Get only the first 6 characters from the pasted text
      const numericText = pastedText.replace(/\D/g, ''); // Remove non-numeric characters
      for (let i = 0; i < numericText.length; i++) {
        const digitControl = this.verifyOTPForm.get('digit_' + (index + i));
        if (digitControl) {
          digitControl.setValue(numericText[i]);
          document.getElementById('digit_' + (i + 1)).focus();
        }
        
      }
    }
  }

  selectAuthenticatorOtp(): void {
    this.useAuthenticatorOtp = !this.useAuthenticatorOtp;
    this.verifyOTPForm.reset();
  }

}
