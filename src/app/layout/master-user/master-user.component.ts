import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { NgbCalendar, NgbDateAdapter, NgbDateParserFormatter, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router } from '@angular/router';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';

@Component({
    selector: 'app-master-user',
    templateUrl: './master-user.component.html',
    styleUrls: ['./master-user.component.scss'],
    standalone: false
})
export class MasterUserComponent implements OnInit {

  model: NgbDateStruct;
  PageNumber = '1';
  PageSize = '10'
  pageCount: any;
  pageCountArray: any;
  userDetails: any;
  todayDate: string;
  userDept: string;
  fromDate: string;
  shortColumn = 'e.updatedAt';
  sortOrder = 'desc'
  pagination: boolean;
  search: any;
  filter: boolean = false;
  searchOpen: boolean = false;
  loading: boolean;
  p: number = 1;
  filterForm: FormGroup;
  KYClist: any = [];
  isActive = 'RBH';
  subViewMode = 'subtab2';
  statusId = 5;
  sendEmail: boolean;
  resetLoading: boolean

  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
    private formBuilder: FormBuilder,
    private toaster: ToastrService,
    private ngxLoader: NgxUiLoaderService,
    private router: Router,
    private Authentication: AuthenticationService

  ) {
    this.filterForm = new FormGroup({
      fromDate: new FormControl(''),
      toDate: new FormControl(''),
      loading: new FormControl(false),
    });
  }

  ngOnInit() {
    // this.userDetails = JSON.parse(localStorage.getItem("userDetail"));
    let userData = JSON.parse(localStorage.getItem('userDetail'))
    this.userDetails = this.Authentication.decryptService(userData); 
    this.userDept = localStorage.getItem("userDept");
    // var today = new Date();
    // var date = today.toJSON().slice(0, 10);
    // var currentDate = date.slice(0, 4) + '/' + date.slice(5, 7) + '/' + date.slice(8, 10);
    // this.todayDate = currentDate;
    // ////
    // var fullYear = new Date(today.getFullYear(), today.getMonth(), 0);
    // var sliceMonth = fullYear.toJSON().slice(0, 10);
    // var monthFirstDate = sliceMonth.slice(0, 4) + '/' + sliceMonth.slice(5, 7) + '/' + sliceMonth.slice(8, 10);
    // this.fromDate = monthFirstDate;
    this.getKycList(this.shortColumn, this.PageNumber, this.PageSize, this.sortOrder, this.statusId);

  }


  getKycList(shortColumn, PageNumber, PageSize, sortOrder, statusId) {
    // this.KYClist = [];
    this.shortColumn = shortColumn;
    this.PageNumber = PageNumber;
    this.PageSize = PageSize;
    this.sortOrder = sortOrder;
    this.statusId = statusId
    
    if (this.search) {
      this.PageNumber = '1'
      this.p = 1
    }
    // if(this.filterForm.value.search.length >= 3){
    this.loading = true;
    let param = {
      UserId: this.userDetails.userId,
      StatusId: this.statusId,
      FromDate: this.filterForm.value.fromDate ? this.filterForm.value.fromDate : null,
      ToDate: this.filterForm.value.toDate ? this.filterForm.value.toDate : null,
      SearchValue: this.search ? this.search : null,
      SortColumn: this.shortColumn,
      SortOrder: this.sortOrder,
      PageNumber: this.PageNumber,
      PageSize: this.PageSize,
      IsSendEmail: this.sendEmail ? this.sendEmail : false,
      UserEmail: this.userDetails.emailId
    }
    this.http.post(environment.APIBaseUrl + 'api/ReportPanel/SearchAndFiltersEkyc', this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.KYClist = val.data.ResponseList;
          this.pagination = false
          this.pageCount = val.data.TotalRow.totalRow;
          if (val.data.ResponseStatus && this.sendEmail) {
            this.toaster.success(val.data.ResponseMsg)
          }
          this.sendEmail = false;
          this.loading = false;
          this.resetLoading = false

        }
      );
    error => {
      this.loading = false;
    }
    // }
  }

  resetFilter(num) {
    this.filterForm = new FormGroup({
      fromDate: new FormControl(''),
      toDate: new FormControl(''),
      loading: new FormControl(false),
    });
    if (num == 1) {
      this.resetLoading = true;
      this.getKycList(this.shortColumn, this.PageNumber, this.PageSize, this.sortOrder, this.statusId);
    }
  }

  OnStatusClick(statusid) {
    this.isActive = statusid;
  }

  onLoggedout() {
    const paramData = {
      emailaddress : this.userDetails.emailId,
      userId :this.userDetails.userId,
      Medium:"Onboarding",
      IsLogout:1
  }
  let urlData = environment.APIBaseUrl + "api/UserV2/UserLogOut";
  this.http.post(urlData, this.Authentication.setRequestParam(paramData), this.Authentication.getheader()).subscribe(
      (val: any) => {

      },(error) => {
        console.log(error);
    })
    localStorage.clear();
    this.router.navigate(['ekyc/login']);
  }
}
