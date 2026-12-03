import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from "@angular/common/http";
import { NgbCalendar, NgbDateAdapter, NgbDateParserFormatter, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router } from '@angular/router';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';

@Component({
    selector: 'app-bm',
    templateUrl: './bm.component.html',
    styleUrls: ['./bm.component.scss'],
    standalone: false
})
export class BmComponent implements OnInit {

  model: NgbDateStruct;
  kyc_branch_transfer;
  kyc_transfer;
  isActive = 'RBH';
  nosearchdata: boolean = true;
  searchlength: number = 0;
  searchlengthM: number = 0;
  ekycData = [];
  userDetails;
  userDept: string
  todayDate: string;
  fromDate: string;
  subViewMode = 'subtab1';
  subViewModemodification = 'submtab11';
  viewRemark: boolean = false;
  deletekyc: boolean = false;
  viewremarks = [];
  searchdata = [];
  searchByDateData : any;
  dateSearch: FormGroup;
  searchFromDate: string;
  searchToDate: string;
  frmDate;
  toDate;
  serchByDateResult = false;
  searchKey = '';
  ekycBranchData = [];
  kyctransfer: boolean = false;
  currentstage: any;
  kycdetails = [];
  selecekyctedbranch: any[];
  selectedekycforkyc: any;
  reason: any;
  deleteKycDetail: any;
  delete_reason;
  modifyData = [];
  searchdataM = []
  toDateModify: any;
  frmDateModify: any;
  searchFromDateModify: any;
  searchToDateModify: any
  serchByDateResultModify: boolean;
  searchKeyM = '';
  pageCount: any;
  pageCountArray = [];
  page = 1
  pageSearchCount: any;
  pageCountSearchArray: any;
  pageSearchCountByDate: any;
  pageCountSearchArrayDate: any[];
  searchByDateDataM: any;
  statusId: any;
  searchTextForkyc: string = '';
  searchTextForModify: string;
  applicationSearchOpen: boolean = false;
  modificationSearchOpen: boolean = false;
  applicationStatus: number = 0;
  futureDate: string;
  minimumDate:string;

  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
    private formBuilder: FormBuilder,
    private toaster: ToastrService,
    private ngxLoader: NgxUiLoaderService,
    private router: Router,
    private Authentication: AuthenticationService,
    private Helper: HelperService
  ) { }

  ngOnInit() {
    // this.userDetails = JSON.parse(localStorage.getItem("userDetail"));
    let data = JSON.parse(localStorage.getItem('userDetail'))
    this.userDetails = this.Authentication.decryptService(data); 
    this.userDept = localStorage.getItem("userDept");
    var today = new Date();
    var date = today.toJSON().slice(0, 10);
    var currentDate = date.slice(0, 4) + '/' + date.slice(5, 7) + '/' + date.slice(8, 10);
    this.todayDate = currentDate;
    ////
    var fullYear = new Date(today.getFullYear(), today.getMonth(), 0);
    var sliceMonth = fullYear.toJSON().slice(0, 10);
    var monthFirstDate = sliceMonth.slice(0, 4) + '/' + sliceMonth.slice(5, 7) + '/' + sliceMonth.slice(8, 10);
    this.fromDate = monthFirstDate

    // this.getAllekycbyRBH(2, 1);
    this.getAllModification('open');
    this.futureDate=this.Helper.disabledFutureDate()
    this.minimumDate=this.Helper.disableMidDate()

  }

  resetForm() {
    this.searchTextForkyc = '';
    this.frmDate ='';
    this.toDate = '';
    this.applicationStatus=0;
    this.searchByDateData = null;
  }

  resetFormModify() {
    this.searchTextForModify = '';
    this.frmDateModify = '';
    this.toDateModify = '';
    this.getAllModification('open');
    this.subViewModemodification = 'submtab11';
    this.serchByDateResultModify=false;
    this.searchlengthM=0;
  }

  searchByDate(status,PageCount) {
    if (this.frmDate && this.toDate) {
      this.searchFromDate = this.frmDate.slice(0, 4) + '/' + this.frmDate.slice(5, 7) + '/' + this.frmDate.slice(8, 10);
      this.searchToDate = this.toDate.slice(0, 4) + '/' + this.toDate.slice(5, 7) + '/' + this.toDate.slice(8, 10);
    }
    else if(!this.searchTextForkyc || ( !this.frmDate && this.toDate) || ( this.frmDate && !this.toDate)){
      this.toaster.error("Please select From date and To date");
      return
    }
    this.statusId=status;
    this.subViewMode="subtab" + status;
    console.log(this.subViewMode)
    this.pageCountSearchArrayDate = [];
    this.ngxLoader.start();
    const param = {
      "SearchText": this.searchTextForkyc,
      "UserId": this.userDetails.userId,
      "FromDate": this.frmDate ? this.searchFromDate : '',
      "StatusId": parseInt(status),
      "ToDate": this.toDate ? this.searchToDate : '',
      "PageNumber": PageCount,
    }
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchApplicationForBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          this.ngxLoader.stop();
          if(val.data.responseList.length){
            this.searchByDateData = val.data.responseList;
          }
          else{
            this.searchByDateData = null;
          }
          this.pageSearchCountByDate = val.data.Count.PageCnt
          this.serchByDateResult = true

          for (var i = 1; i < this.pageSearchCountByDate; i++) {
            this.pageCountSearchArrayDate.push(i)
          }
        },
        error => {
          console.log(error)
        }
      )
  }

  // changeStatue(){
  //   this.subViewMode="subtab" + this.applicationStatus;
  //   this.statusId==this.applicationStatus;
  // }

  OnStatusClick(statusid) {
    this.isActive = statusid;
  }

  getAllekycbyRBH(status, PageCount) {
    this.ngxLoader.start();
    this.statusId = status
    this.searchlength = 0;
    
    this.pageCountArray = [];
    const param = {
      "StatusId": status,
      "UserId": this.userDetails.userId,
      "FromDate": "2018/01/01",
      "ToDate": this.todayDate,
      "PageNumber": PageCount,
    }
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetDateWiseApplicationForBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          console.log(val.data);
          this.ekycData = val.data.responseList;
          this.pageCount = val.data.Count.PageCnt
          // this.pageCount = 10;

          this.ngxLoader.stop();
          for (var i = 1; i < this.pageCount; i++) {
            this.pageCountArray.push(i)
          }

          console.log(this.pageCountArray)
          

        },
        error => {
          console.log(error)
        }
      )
  }

  viewAllRemark(kycdetails, stage) {
    const param = {
      "EkycId": kycdetails.eKycApplicationId
    }
    let url = environment.APIBaseUrl + "api/Auditor/GetRemarksByEkycId";
    this.http.post(url, this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          console.log(val.data);
          this.viewRemark = true;
          this.viewremarks = val.data;
          
        },
        error => {
          console.log(error)
        }
      )

  }

  onSearchChangeforRbh(searchValue, PageCount) {
    this.ngxLoader.start();
    this.statusId = 0
    this.serchByDateResult = false;
    this.pageCountSearchArray = [];
    this.searchKey = searchValue
    if (searchValue.length == 0 || searchValue == '') {
      this.nosearchdata = true
      this.searchlength = 0;
      this.cd.detectChanges();
      this.ngxLoader.stop();
    }
    else {
      this.searchlength = 1;
      
      const param = {
        "SearchText": searchValue,
        "UserId": this.userDetails.userId,
        "PageNumber": PageCount,
        "FromDate": '',
        "ToDate": ''
      }
      this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchApplicationForBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
        .subscribe(
          (val: any) => {
            // this.branchData = val.data;
            // this.ngxLoader.stop(); 
            console.log(val.data);
            this.searchdata = val.data.responseList;
            this.pageSearchCount = val.data.Count.PageCnt
            // this.pageCount = 10;
            this.ngxLoader.stop();

            for (var i = 1; i < this.pageSearchCount; i++) {
              this.pageCountSearchArray.push(i)
            }

          },
          error => {
            console.log(error)
          }
        )
    }

  }

  sendReportToEmail() {
    this.ngxLoader.start();
    if (this.frmDate && this.toDate) {
      this.searchFromDate = this.frmDate.slice(0, 4) + '/'
        + this.frmDate.slice(5, 7) + '/'
        + this.frmDate.slice(8, 10);
      this.searchToDate = this.toDate.slice(0, 4) + '/'
        + this.toDate.slice(5, 7) + '/'
        + this.toDate.slice(8, 10);
    }

    let param = {
      "SearchText": this.searchTextForkyc,
      "UserId": this.userDetails.userId,
      "FromDate": this.frmDate ? this.searchFromDate : '',
      "ToDate":  this.toDate ? this.searchToDate : '',
      "StatusId": this.applicationStatus,
      
    }

    // if (this.statusId !== 0) {
    
    //   param = {
    //     "SearchText": this.searchKey,
    //     "UserId": this.userDetails.userId,
    //     "FromDate": "2018/01/01",
    //     "ToDate": this.todayDate,
    //     "StatusId": this.statusId,
    //   }

    // }
    // if (this.statusId == 0) {
    
    //   param = {
    //     "SearchText": this.searchKey,
    //     "UserId": this.userDetails.userId,
    //     "FromDate": "2018/01/01",
    //     "ToDate": this.todayDate,
    //     "StatusId": 0,
    //   }

    // }
    // if (this.frmDate !== undefined || this.toDate !== undefined) {
    
    //   param = {
    //     "SearchText": this.searchKey,
    //     "UserId": this.userDetails.userId,
    //     "FromDate": this.searchFromDate,
    //     "ToDate": this.searchToDate,
    //     "StatusId": 0,
    //   }

    // }
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetExcelAndSendEmailBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          this.ngxLoader.stop();
          console.log(val.data);
          if (val.data.ResponseStatus == true) {
            this.toaster.success(val.data.ResponseMsg);
          }
          else {
            this.toaster.error(val.data.ResponseMsg);
          }
        },
        error => {
          console.log(error)
        }
      )
  }

  SendAuthReportToEmail() {
    this.ngxLoader.start();
    if (this.frmDate && this.toDate) {
      this.searchFromDate = this.frmDate.slice(0, 4) + '/'
        + this.frmDate.slice(5, 7) + '/'
        + this.frmDate.slice(8, 10);
      this.searchToDate = this.toDate.slice(0, 4) + '/'
        + this.toDate.slice(5, 7) + '/'
        + this.toDate.slice(8, 10);
    }

    let param = {
      "SearchText": this.searchTextForkyc,
      "UserId": this.userDetails.userId,
      "FromDate": this.frmDate ? this.searchFromDate : '',
      "ToDate":  this.toDate ? this.searchToDate : '',
      "StatusId": this.applicationStatus,
    }

    // if (this.frmDate == undefined || this.toDate == undefined) {
    //   param = {
    //     "SearchText": this.searchKey,
    //     "UserId": this.userDetails.userId,
    //     "FromDate": "2018/01/01",
    //     "ToDate": this.todayDate,
    //     "StatusId": this.statusId,
    //   }
    
    // }
    // else{
    //   param = {
    //     "SearchText": this.searchKey,
    //     "UserId": this.userDetails.userId,
    //     "FromDate":this.searchFromDate,
    //     "ToDate" :this.searchToDate,
    //     "StatusId" :0,
    //   }
    
    // }
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetExcelAndSendEmailForAuthorized", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          this.ngxLoader.stop();
          console.log(val.data);
          if (val.data.ResponseStatus == true) {
            this.toaster.success(val.data.ResponseMsg);
          }
          else {
            this.toaster.error(val.data.ResponseMsg);
          }
        },
        error => {
          console.log(error)
        }
      )
  }

  // modification

  getAllModification(status) {
    this.ngxLoader.start();
    const param = {
      "RequestStatus": status,
      "UserId": this.userDetails.userId,
      "FromDate": "2018/01/01",
      "ToDate": this.todayDate,
      // "PageNumber" : 1
    }

    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetModificationRequestdetailsForBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.modifyData = val.data;
          this.ngxLoader.stop();
        },
        error => {
          console.log(error)
        }
      )
  }

  onSearchChangeforModify(searchValuem: string) {
    this.ngxLoader.start();
    this.serchByDateResult = false
    this.searchKeyM = searchValuem
    if (searchValuem.length == 0 || searchValuem == '') {
      this.nosearchdata = true
      this.searchlengthM = 0;
      this.cd.detectChanges();
      this.ngxLoader.stop();
    }
    else {
      this.searchlengthM = 1;
      
      const param = {
        "SearchText": this.searchKeyM,
        "UserId": this.userDetails.userId,
        "FromDate": "",
        "ToDate": ""
      }
      this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchModificationDetailsForBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
        .subscribe(
          (val: any) => {
            // this.branchData = val.data;

            console.log(val.data);
            this.searchdataM = val.data;
            this.serchByDateResultModify = false
            this.ngxLoader.stop();
          },
          error => {
            console.log(error)
          }
        )
    }
  }

  searchByDateModify() {

    if (this.frmDateModify !== undefined || this.toDateModify !== undefined) {
      this.searchFromDateModify = this.frmDateModify.slice(0, 4) + '/' + this.frmDateModify.slice(5, 7) + '/' + this.frmDateModify.slice(8, 10);
      this.searchToDateModify = this.toDateModify.slice(0, 4) + '/' + this.toDateModify.slice(5, 7) + '/' + this.toDateModify.slice(8, 10);
    }
    else {
      this.toaster.error("Please select From date and To date");
      return
    }
    this.ngxLoader.start();
    // this.searchFromDateModify = this.frmDateModify.slice(0, 4) + '/' + this.frmDateModify.slice(5, 7) + '/' + this.frmDateModify.slice(8, 10);
    // this.searchToDateModify = this.toDateModify.slice(0, 4) + '/' + this.toDateModify.slice(5, 7) + '/' + this.toDateModify.slice(8, 10);
    const param = {
      "SearchText": this.searchKeyM,
      "UserId": this.userDetails.userId,
      "FromDate": this.searchFromDateModify,
      "ToDate": this.searchToDateModify
    }
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchModificationDetailsForBM", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          // this.ngxLoader.stop(); 
          console.log(val.data);

          this.searchByDateDataM = val.data;
          this.serchByDateResultModify = true
          this.ngxLoader.stop();
        },
        error => {
          console.log(error)
        }
      )
  }

}
