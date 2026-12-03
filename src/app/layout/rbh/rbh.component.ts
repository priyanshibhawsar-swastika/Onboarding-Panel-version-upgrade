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
    selector: 'app-rbh',
    templateUrl: './rbh.component.html',
    styleUrls: ['./rbh.component.scss'],
    standalone: false
})

export class RBHComponent implements OnInit {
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
  searchByDateData:any;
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
  reportSearchOpen: boolean = false;
  p: number = 1;
  frmDateReport:any;
  toDateReport:any;
  searchTextForReport:any;
  searchFromDateReport:any;
  searchToDateReport:any;
  searchByDateDataReport:any ;
  searchlengthReport: number = 0;
  searchKeyReport = '';
  pageSize: any;
  searchPage: any;
  Isexport: any;
  exportData: any;
  tabActive: string;
  searchEsignReport:any;
  esignDataReport:any;
  frmDateEsign: any;
  toDateEsign: any;
  searchFromEsignReport:any;
  searchToEsignReport:any;
  futureDate: string;
  minimumDate:string;
  applicationStatus: number = 0;
  subtab: any;
  monthValidation: string;
  previous: Date;
  maxMonth: any;
  maxDay: any;
  myCount: number;
  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
    private formBuilder: FormBuilder,
    private toaster: ToastrService,
    private ngxLoader: NgxUiLoaderService,
    private router: Router,
    private Authentication: AuthenticationService,
    public Helper: HelperService
  ) { }

  ngOnInit() {
    // this.userDetails = JSON.parse(localStorage.getItem("userDetail"));
    let userData = JSON.parse(localStorage.getItem('userDetail'))
    this.userDetails = this.Authentication.decryptService(userData); 
    this.userDept = localStorage.getItem("userDept");
    var today = new Date();
    var date = today.toJSON().slice(0, 10);
    var currentDate = date.slice(0, 4) + '/' + date.slice(5, 7) + '/' + date.slice(8, 10);
    this.todayDate = currentDate;
    ////
    var fullYear = new Date(today.getFullYear(), today.getMonth(), 0);
    var sliceMonth = fullYear.toJSON().slice(0, 10);
    var monthFirstDate = sliceMonth.slice(0, 4) + '/' + sliceMonth.slice(5, 7) + '/' + sliceMonth.slice(8, 10);
    this.fromDate = monthFirstDate;
    // this.getAllekycbyRBH(2, 1);
    this.getAllModification('open');
    this.reportTab('Referral');
    this.searchEsignReport='';
    this.futureDate=this.Helper.disabledFutureDate()
    this.minimumDate=this.Helper.disableMidDate()
  }

  getPreviousDay(date = new Date()) {
    this.previous = new Date(date.getTime());
    this.previous.setDate(date.getDate() - 90);
    let month = this.previous.getMonth() + 1
    let day = this.previous.getDate()
    if(month < 10){
      this.maxMonth = '0' + month;
    } else {
      this.maxMonth = month
    }     
    if(day < 10){
      this.maxDay = '0' + day;
    } else {
      this.maxDay = day
    }
    let previous = this.previous.getFullYear() + '-' + this.maxMonth + '-' + this.maxDay  ;
    return previous;
  }

  getnextDays() {
    let currentDate = new Date(this.frmDate);
    currentDate.setDate(currentDate.getDate() + 90);
    let month = currentDate.getMonth() + 1
    let day = currentDate.getDate()
    if(month < 10){
      this.maxMonth = '0' + month;
    } else {
      this.maxMonth = month
    }     
    if(day < 10){
      this.maxDay = '0' + day;
    } else {
      this.maxDay = day
    }
    let previous = currentDate.getFullYear() + '-' + this.maxMonth + '-' + this.maxDay  ;
    return previous;
  }

  modFromDate(){
    let currentDate = new Date();
    let selectedDate = new Date(this.frmDate);
    let differenceTime = currentDate.getTime() - selectedDate.getTime();
    let differenceDays = Math.ceil(differenceTime / (1000 * 60 * 60 * 24));
    if(differenceDays >= 90){
        this.monthValidation=this.getnextDays()
    }
    else{
      this.monthValidation = this.Helper.disabledFutureDate()
    }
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
    this.frmDateModify ='';
    this.toDateModify = '';
    this.getAllModification('open');
    this.serchByDateResultModify = false;
    this.subViewModemodification = 'submtab11'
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
  
    this.pageCountSearchArrayDate = [];
    this.ngxLoader.start();
    this.statusId=status;
    this.subViewMode="subtab" + status;
    const param = {
      "SearchText": this.searchTextForkyc,
      "UserId": this.userDetails.userId,
      "StatusId": status,
      "FromDate": this.frmDate ? this.searchFromDate : '',
      "ToDate": this.toDate ? this.searchToDate : '',
      "PageNumber": PageCount,
    }
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchApplicationForRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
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
          if(val.data.Count.RecordCnt >=50){
            let reminder = val.data.Count.RecordCnt%50
            this.myCount = val.data.Count.RecordCnt/50 + (reminder > 0 ? 1 : 0)
            this.pageSearchCountByDate = this.myCount
          }
          else{
            this.pageSearchCountByDate = val.data.Count.PageCnt
          }
          this.statusId=status;
          this.serchByDateResult = true
          this.subtab=this.subtab + this.applicationStatus
          for (var i = 1; i <= this.pageSearchCountByDate; i++) {
            this.pageCountSearchArrayDate.push(i)
          }
          // for (var i = 1; i < this.pageCount; i++) {
          //   this.pageCountArray.push(i)
          // }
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
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetDateWiseApplicationForRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          //console.log(val.data);
          this.ekycData = val.data.responseList;
          this.pageCount = val.data.Count.PageCnt
          // this.pageCount = 10;

          this.ngxLoader.stop();
          for (var i = 1; i < this.pageCount; i++) {
            this.pageCountArray.push(i)
          }

          //console.log(this.pageCountArray)
          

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
      this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchApplicationForRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
        .subscribe(
          (val: any) => {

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
    if (this.frmDate && this.toDate)  {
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

    // let param = {}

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
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetExcelAndSendEmail", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          this.ngxLoader.stop();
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

    // let param = {}

    // if (this.frmDate == undefined || this.toDate == undefined) {
     let param = {
        "SearchText": this.searchTextForkyc,
        "UserId": this.userDetails.userId,
        "FromDate": this.frmDate ? this.searchFromDate : '',
        "ToDate": this.toDate ? this.searchToDate : '',
        "StatusId": this.applicationStatus,
      }
      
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

  transferToKycByAdmin(branch, stage) {
    this.selectedekycforkyc = branch;
    const param = {
      "UserId":this.userDetails.userId
    }
    let url = environment.APIBaseUrl + "api/ReportPanel/BindBranchMasterRBH"
    this.http.post(url, this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          
          this.ekycBranchData = val.data;
          this.currentstage = stage
          this.kyctransfer = true;
        },
        error => {
        }
      )
  }

  getkycfromBranch(event, kycteam) {
    this.selecekyctedbranch = kycteam;
    const param = {
      "BranchName": kycteam.branch_name
    }
    let url = environment.APIBaseUrl + "api/UserV2/getAllRMByBranch"
    this.http.post(url,this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {

          this.kycdetails = val.data;
          
        },
        error => {
          console.log(error)
        }
      )
  }

  deleteModal(item_employee) {
    this.deletekyc = true;
    this.deleteKycDetail = item_employee

    
  }

  transfertokyc(branchid, kycid) {
    

    const param = {
      "eKycAppId": this.selectedekycforkyc.eKycApplicationId,
      "AssignTo": kycid,
      "TransferBy": this.userDetails.userId,
    }
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/eKycTransferToAnotherRMByRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          // this.ngxLoader.stop(); 

          if (val.data.ResponseStatus == true) {
            this.toaster.success(val.data.ResponseMsg, 'Success');
          }
          else {
            this.toaster.error(val.data.ResponseMsg, 'Failed');
          }
          this.kyctransfer = false;
          this.getAllekycbyRBH(2, 1);
        },
        error => {
          console.log(error)
        }
      )
  }

  deletekycbyadmin() {
    
    this.reason = this.delete_reason
    const param = {
      "DelCustomerId": this.deleteKycDetail.CustomerId,
      "DelEkycAppId": this.deleteKycDetail.eKycApplicationId,
      "DeleteBy": this.userDetails.userId,
      "ReasonToDelete": this.reason,

    }
    
    this.http.post(environment.APIBaseUrl + "api/Kyc/DeleteAllEkycInformation", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          // this.branchData = val.data;
          // this.ngxLoader.stop(); 
          this.toaster.success(val.data.Message);
          this.deletekyc = false;
          this.getAllekycbyRBH(2, 1);
        },
        error => {
          console.log(error)
          this.toaster.error(error);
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

    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/GetModificationRequestdetailsForRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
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
      this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchModificationDetailsForRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
        .subscribe(
          (val: any) => {
            this.searchdataM = val.data;
            this.serchByDateResultModify = false
            this.ngxLoader.stop();
          },
          error => {
            this.ngxLoader.stop();
            console.log(error)
            this.toaster.error(error.error.message);
          }
        )
    }
  }

  searchByDateModify() {

    if ((this.frmDateModify && this.toDateModify) || this.searchTextForModify && this.frmDateModify && this.toDateModify) {
      this.searchFromDateModify = this.frmDateModify.slice(0, 4) + '/' + this.frmDateModify.slice(5, 7) + '/' + this.frmDateModify.slice(8, 10);
      this.searchToDateModify = this.toDateModify.slice(0, 4) + '/' + this.toDateModify.slice(5, 7) + '/' + this.toDateModify.slice(8, 10);
    }
    else if(this.searchTextForModify && (!this.frmDateModify && !this.toDateModify)){
      this.searchFromDateModify = ''
      this.searchToDateModify = ''
    }
    else {
      this.toaster.error("Please select From date and To date");
      return
    }
    this.ngxLoader.start();
    const param = {
      "SearchText": this.searchTextForModify,
      "UserId": this.userDetails.userId,
      "FromDate": this.searchFromDateModify,
      "ToDate": this.searchToDateModify
    }
    
    this.http.post(environment.APIBaseUrl + "api/ReportPanel/SearchModificationDetailsForRBH", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {


          this.searchByDateDataM = val.data;
          this.serchByDateResultModify = true
          this.ngxLoader.stop();
        },
        error => {
          this.ngxLoader.stop();
          console.log(error)
          this.toaster.error(error.error.message);
        }
      )
  }


  searchByDateReport(Isexport,pageSize, pageNum){
    if(!Isexport){
      this.pageSize = pageSize;
    }
    if (this.frmDateReport && this.toDateReport) {
      this.searchFromDateReport = this.frmDateReport.slice(0, 4) + '/' + this.frmDateReport.slice(5, 7) + '/' + this.frmDateReport.slice(8, 10);
      this.searchToDateReport = this.toDateReport.slice(0, 4) + '/' + this.toDateReport.slice(5, 7) + '/' + this.toDateReport.slice(8, 10);
    }
    this.ngxLoader.start();
    const param = {
      "UserId": this.userDetails.userId,
      "ReferralCode":this.searchTextForReport,
      "IsExport":Isexport,
      "PageNumber":pageNum,
      "PageSize":pageSize,
      "FromDate": this.searchFromDateReport ,
      "ToDate": this.searchToDateReport,
    }
    
    this.http.post(environment.APIBaseUrl + "api/Report/GetEkycByReferralReportAndExport", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          if(!Isexport){
            this.searchByDateDataReport = val.data.responseList;
            this.p = pageNum;
            this.pageCount = val.data.Count.RecordCnt
          }
          else{
            let element = document.createElement('a');
            element.setAttribute('href', val.data.ExcelFile.FilePath);
            element.style.display = 'none';
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
          }
          this.ngxLoader.stop();
        },
        error => {
          console.log(error)
        }
      )
}


  resetReport(){
    this.searchTextForReport='';  
    this.frmDateReport=''; 
    this.toDateReport=''; 
    this.searchByDateDataReport=null;
  }

  reportTab(statusid: string,){
    this.tabActive = statusid;
  }

  //esign report
  esignReport(Isexport,pageSize, pageNum){
    if(!Isexport){
      this.pageSize = pageSize;
    }
    if (this.frmDateEsign && this.toDateEsign) {
      this.searchFromEsignReport = this.frmDateEsign.slice(0, 4) + '/' + this.frmDateEsign.slice(5, 7) + '/' + this.frmDateEsign.slice(8, 10);
      this.searchToEsignReport = this.toDateEsign.slice(0, 4) + '/' + this.toDateEsign.slice(5, 7) + '/' + this.toDateEsign.slice(8, 10);
    }
    
    
    this.ngxLoader.start();
    const param = {
      "UserId": this.userDetails.userId,
      "companyId":this.userDetails.CompanyId,
      "Key":this.searchEsignReport,
      "IsExport":Isexport,
      "PageNumber":pageNum,
      "PageSize":pageSize,
      "FromDate": this.searchFromEsignReport,
      "ToDate": this.searchToEsignReport,
    }
    
    this.http.post(environment.APIBaseUrl + "api/Report/GetEkycEsignReportAndExport", this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.ngxLoader.stop();
          if(!Isexport){
            if(val.data.responseList.length > 0){
              this.esignDataReport = val.data.responseList;
            }
            else{
              this.esignDataReport = null;
            }
            
            this.p = pageNum;
            this.pageCount = val.data.Count.RecordCnt
          }
          else {
            let element = document.createElement('a');
            element.setAttribute('href', val.data.ExcelFile.FilePath);
            element.style.display = 'none';
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
          }

          this.ngxLoader.stop();
        },
        error => {
          console.log(error.error.message)
          this.ngxLoader.stop();
          this.toaster.error(error.error.message);
        }
      )
  }

  //reset esign report
  resetEsignReport(){
    this.searchEsignReport = '';
    this.frmDateEsign ='';
    this.toDateEsign = '';
    this.esignDataReport = null;
  }
  

}
