import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-set-mpin',
    templateUrl: './set-mpin.component.html',
    styleUrls: ['./set-mpin.component.scss'],
    standalone: false
})
export class SetMpinComponent implements OnInit {
  baseURL = environment.jarvisBaseURL;
  setPinForm:FormGroup;
  loading:boolean;
  confirmPin:boolean;
  shaowpin:boolean;
  matchPassword: boolean;
  weakPinMSG: string;
  
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private toaster: ToastrService,
    private CRS:CommonRequestService,
    private REQ : RequestEnumService
  ) { }

  ngOnInit() {
    this.setPinForm = this.formBuilder.group({
      digit_1: ['',[Validators.required,Validators.maxLength(1)]],
      digit_2: ['',[Validators.required,Validators.maxLength(1)]],
      digit_3: ['',[Validators.required,Validators.maxLength(1)]],
      digit_4: ['',[Validators.required,Validators.maxLength(1)]],
      digit_5: ['',[Validators.required,Validators.maxLength(1)]],
      digit_6: ['',[Validators.required,Validators.maxLength(1)]],
      digit_7: ['',[Validators.required,Validators.maxLength(1)]],
      digit_8: ['',[Validators.required,Validators.maxLength(1)]],
    })
    if(localStorage.getItem("verifyOtp")){
      setTimeout(() => {
        document.getElementById('digit_1').focus();
      }, 10);
    }
    else{
      this.router.navigate(['/'])
    }
  }

  /** Managing key tab action basis of key code */
  keytab(event: any, maxLength: any, fieldType: any) {
    let nextInput = event.srcElement.nextElementSibling; // get the sibling element
    let prevInput = event.srcElement.previousSibling;
    var target = event.target || event.srcElement;
    var maxl = target.maxLength;
    if (event.code === 'Backspace' && event.target.value === '' && fieldType != 'First') {
      prevInput.focus();
      prevInput.select();
    } else if (nextInput == null || maxl > target.value.length) {  // check the maxLength from here
      return;
    } else if (fieldType == 'Fourth') {  // check the maxLength from here
      setTimeout(() => {
        document.getElementById('digit_5').focus();
        //@ts-ignore
        document.getElementById('digit_5').select();
      }, 0);
    } else {
      nextInput.focus();
      nextInput.select();
    }
  }

  
    //implement for select current field
    selectField(event: any){
      const input = event.target as HTMLInputElement;
      //@ts-ignore
      document.getElementById(input.id).select();
    }

    /**
   * use checkPin for check enter pin and confirm pin are same or not
   */
    checkPin() {
       let enterPin = this.setPinForm.value.digit_1 + this.setPinForm.value.digit_2 + this.setPinForm.value.digit_3 + this.setPinForm.value.digit_4;
       this.weakPinValidator(enterPin);
      if(this.setPinForm.valid){       
        let confirmPin = this.setPinForm.value.digit_5 + this.setPinForm.value.digit_6 + this.setPinForm.value.digit_7 + this.setPinForm.value.digit_8;
        if (enterPin == confirmPin) {
          this.matchPassword = false;
        } else {
          this.matchPassword = true;
        }
      }
    }


    setMpin(){
      if(this.setPinForm.valid){
        const OTP = this.setPinForm.value.digit_5 + this.setPinForm.value.digit_6 +
        this.setPinForm.value.digit_7 +
        this.setPinForm.value.digit_8;
        this.loading = true
        const params = {
          'employeeEmail': this.CRS.decryptService("userEmail",false),
          "mpin": OTP,
          "apiAccessKey": this.CRS.decryptService("ApiAccessKey", false),
          'generationSource': 'ONBOARDING'
        };
        this.http.post(this.REQ.SETUP_MPIN, this.CRS.setJarvisParam(params)).subscribe((res: any) => {
          this.loading = false
          this.toaster.success(res.result.responseMessage);
          this.router.navigate(['ekyc/login/verify-mpin'])
        }, (error: any) => {
          this.loading = false
          let data = error.error
          this.toaster.error(data.responseException.validationErrors[0].message);
        });  
      }
      else{
        this.loading = false
      }
    }

    weakPinValidator(pin){
      if (/^(\d)\1{3}$/.test(pin)) {
        // Reject repeated digits (e.g., 1111, 2222)
        this.weakPinMSG = 'PIN should not have repeated digits';   
        return false
      } else if (/^(0123|1234|2345|3456|4567|5678|6789|9876|8765|7654|6543|5432|4321|3210)$/.test(pin)) {
        // Reject sequential digits (e.g., 1234, 4321)
        this.weakPinMSG = 'PIN should not have sequential digits';
        return false
      } else if (/^(0000|2468|1357)$/.test(pin)) {
        // Reject common patterns (e.g., 0000, 2468)
        this.weakPinMSG = 'PIN should not follow common patterns';
        return false
      } else {
        this.weakPinMSG = null;
        return true
      }
    }

}
