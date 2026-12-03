import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/shared/services/authentication.service';
import jwt_decode from 'jwt-decode';
import * as CryptoJS from 'crypto-js';
import { environment } from 'src/environments/environment';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
@Component({
    selector: 'app-verify-mpin',
    templateUrl: './verify-mpin.component.html',
    styleUrls: ['./verify-mpin.component.scss'],
    standalone: false
})
export class VerifyMpinComponent implements OnInit {
  baseURL = environment.jarvisBaseURL;
  verifyPinForm: FormGroup
  loading: boolean;
  shaowpin: boolean;
  data: any;
  tokenEncrypt: any;
  encryptText: any;
  roleModal: boolean;
  selectRoleForm: FormGroup;
  multiRoleRes: any =[];
  empId: any;
  submittedRole = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private toaster: ToastrService,
    private Auth: AuthenticationService,
    private CRS : CommonRequestService,
    private REQ : RequestEnumService
  ) { }

  ngOnInit() {
    this.verifyPinForm = this.formBuilder.group({
      digit_1: ['', [Validators.required, Validators.maxLength(1)]],
      digit_2: ['', [Validators.required, Validators.maxLength(1)]],
      digit_3: ['', [Validators.required, Validators.maxLength(1)]],
      digit_4: ['', [Validators.required, Validators.maxLength(1)]],
    });

    this.selectRoleForm = this.formBuilder.group({
      role: ['', [Validators.required]]
    });

    if (localStorage.getItem("verifyOtp")) {
      setTimeout(() => {
        document.getElementById('digit_1').focus();
      }, 10);
    }
    else {
      this.router.navigate(['/'])
    }
  }
  get r() { return this.selectRoleForm.controls; }
  //implement for dencrypt by CryptoJS
  decryptValue(value) {
    return CryptoJS.AES.decrypt(value.trim(), 'ThisisAES256Key').toString(CryptoJS.enc.Utf8);
  }
  /** Managing key tab action basis of key code */
  keytab(event: any, maxLength: any, fieldType: any) {
    let nextInput = event.srcElement.nextElementSibling; // get the sibling element
    let prevInput = event.srcElement.previousSibling;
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
      nextInput.focus();
      nextInput.select();
    }   // focus if not null
  }

  //implement for select current field
  selectField(event: any) {
    const input = event.target as HTMLInputElement;
    //@ts-ignore
    document.getElementById(input.id).select();
  }
  /** Verify M-PIN API Integration */
  verifyMpin() {
    if (this.verifyPinForm.valid) {
      // this.ngxLoader.start();
      this.loading = true
      const OTP = this.verifyPinForm.value.digit_1 + this.verifyPinForm.value.digit_2 +
        this.verifyPinForm.value.digit_3 +
        this.verifyPinForm.value.digit_4;
      const params = {
        'employeeEmail': this.CRS.decryptService("userEmail", false),
        "apiAccessKey": this.CRS.decryptService("ApiAccessKey", false),
        'generationSource': 'ONBOARDING',
        "mpin": OTP,
      };
      this.http.post(this.REQ.VERIFY_MPIN, this.CRS.setJarvisParam(params)).subscribe((val: any) => {
        // this.ngxLoader.stop();        
        this.data = val;        
        if (val.result.data) {
          localStorage.removeItem("verifyOtp");
          localStorage.setItem('Token', val.result.data.ekycToken);
          localStorage.setItem('jarvisToken', val.result.data.accessToken);
          let userData: any = jwt_decode(val.result.data.accessToken);
          this.empId = CryptoJS.AES.decrypt(userData.EmployeeId.trim(), 'ThisisAES256Key').toString(CryptoJS.enc.Utf8);
          let userId = CryptoJS.AES.decrypt(userData.UserId.trim(), 'ThisisAES256Key').toString(CryptoJS.enc.Utf8);
          this.checkUserRole(userId);          
        } else {
          this.toaster.error(this.data.result.responseMessage);
        }

      }, (error: any) => {
        // this.ngxLoader.stop();
        this.loading = false;
        this.verifyPinForm.reset();
        setTimeout(() => {
          document.getElementById('digit_1').focus();
        }, 10);
        let data = error.error
        if (data.statusCode == 422) {
          this.toaster.error("You have entered incorrect PIN too many times, please reset the PIN to continue.");
          setTimeout(() => {
            localStorage.clear();
            localStorage.setItem('IsResetMPIN', 'true');
            this.router.navigate(['']);
          }, 2000);
        }
        else {
          this.toaster.error(data.responseException.exceptionMessage);
        }
      });
    }
  }

  /**Implement for reset MPIN */
  forgotPin() {
    localStorage.clear()
    localStorage.setItem('IsResetMPIN', 'true');
    this.router.navigate(['']);
  }

  checkUserRole(userId) {
    this.submittedRole = true;
    this.http.post(this.REQ.GET_USER_MULTIROLEINFOBYID, this.CRS.setRequestParam({ UserId: userId})
  ).subscribe((val: any) => {
          this.multiRoleRes = this.CRS.getResponse(val);
          this.submittedRole = false;
          if(this.data){
              !this.multiRoleRes.IsMultipleRole ? this.checkDepartment(this.multiRoleRes.userDept) : this.roleModal = true;
          } else {
            this.toaster.error(val.message)
          }
        },
        error => {
          this.submittedRole = false;
          this.loading = false
          this.verifyPinForm.reset()
          const detail = this.CRS.getErrorDetail(error)
          this.toaster.error(detail.error.message, 'Oops!');
        }
      )
  }

  checkDepartment(departMent) {
    localStorage.setItem("isLoggedin", "true");
    localStorage.setItem("userName", this.multiRoleRes.userName);
    this.multiRoleRes.employeeId = this.empId;
    this.CRS.encryptService('userDetail',this.multiRoleRes);
    localStorage.removeItem('appId');
    localStorage.setItem("userDept", departMent);
    localStorage.setItem("actualUserDept", departMent);
    this.toaster.success('LoggedIn Successfully!');
    if (departMent == 'Administrator' || departMent == 'HR' || departMent == 'CompanyAdmin' || departMent == 'Compliance') {
      return this.router.navigate(['ekyc/admin']);
    }
    else if (departMent == 'HelpDesk') {
      return this.router.navigate(['ekyc/helpdesk']);
    }
    else if (departMent == 'Auditor') {
      return this.router.navigate(['ekyc/auditor']);
    }
    else if (departMent == 'KYC') {
      return this.router.navigate(['ekyc/dashboard']);
    }
    else if (departMent == 'TSBackOffice') {
      return this.router.navigate(['ekyc/backoffice']);
    }
    else if (departMent == 'Modification') {
      return this.router.navigate(['ekyc/modification']);
    }
    else if (departMent == 'KYCPayment') {
      return this.router.navigate(['ekyc/payments']);
    }
    else if (departMent == 'RBH') {
      return this.router.navigate(['ekyc/RBH']);
    }
    else if (departMent == 'BM') {
      return this.router.navigate(['ekyc/BM']);
    }
    else{
      this.toaster.error("You don't have permission.");
      localStorage.clear();
      this.router.navigate(['ekyc/login']);
    }
  }


}
