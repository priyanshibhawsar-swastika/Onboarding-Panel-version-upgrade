import { Component, OnInit, Input, Output, ChangeDetectorRef, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { HelperService } from 'src/app/shared/services/helper.service';
import { DatePipe } from '@angular/common';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
declare var $: any;

@Component({
    selector: 'app-helpdesk',
    templateUrl: './helpdesk.component.html',
    styleUrls: ['./helpdesk.component.scss'],
    standalone: false
})
export class HelpdeskComponent implements OnInit {

  @Input() searchText;
  @Output() searchModelChange: EventEmitter<any> = new EventEmitter();
  viewMode: string;
  helpDeskData: any[];
  userDetails;
  p: number = 1;
  frmDateHelpDesk: any;
  toDateHelpDesk: any;
  searchTextForHelpDesk: string;
  searchFromDateHelpDesk: any;
  searchToDateHelpDesk: any;
  searchByDateDataHelpDesk: any;
  searchlengthHelpDesk: number = 0;
  searchKeyHelpDesk = '';
  searchPage: any;
  Isexport: any;
  pageCount: any;
  futureDate: string;
  minimumDate: string;
  isActive = 'newApplication';
  subViewMode = 2;
  statusId: any;
  pageCountArray: any[];
  mdpageCount: any;
  pageNumber: number = 1;
  pageSize: number = 25;
  nosearchdata: boolean = true;
  searchlength: number = 0;
  searchdata: any = [];
  searchTextForkyc: string;
  applicationSearchOpen: boolean = false;
  modificationSearchOpen: boolean = false;
  modificationData: any[];
  isModificationActive = 'Open';
  modificationsearchData: any = [];
  searchlengthM: number = 0;
  ekycData: any = [];
  openTimer: any = [];
  diffTime: number;
  getdate: any;
  getData: any = [];
  remarkData: any;
  remarks: any = [];
  remark_feild_list: any = [];
  applicationID: any;
  today: Date;
  endDate: any;
  searchlengthrj: number = 0;
  remark_feild: any;
  remarkDateTime: any;
  loading: boolean;
  dayCount: number;


  constructor(private http: HttpClient, private cd: ChangeDetectorRef, private ngxLoader: NgxUiLoaderService,
     public Helper: HelperService, private CRS: CommonRequestService, private REQ: RequestEnumService) {
  }

  ngOnInit() {
    this.viewMode = 'tab1';
    this.userDetails = this.CRS.decryptService('userDetail',true)
    this.futureDate = this.Helper.disabledFutureDate()
    this.minimumDate = this.Helper.disableMidDate()
    this.getStatusData(2, 25, 1)
    this.getmodificationData('Open', 25, 1)

  }

  OnStatusClick(statusid) {
    this.isActive = statusid;
  }


  openPdf(openpdf) {
    window.open(openpdf, '_blank');
  }

  //get new application list
  async getStatusData(satusId, pageSize, pageNum) {
    this.ngxLoader.start();
    this.subViewMode = satusId;
    this.pageSize = pageSize;
    const param = {
      "StatusId": satusId,
      "PageNumber": pageNum,
      "PageSize": pageSize
    }
    try {
      let details = await this.CRS.setGetData(this.REQ.GET_ALLAPPLICATION_DETAILSPAGEWISE, param);
      if (details) {
        this.ngxLoader.stop();
        this.ekycData = details.responseList;
        this.pageCount = details.Count.RecordCnt;
        this.p = pageNum;
      }
    } catch (error) {
      this.ngxLoader.stop()

    }
    finally {
      this.ngxLoader.stop();
    }
  }



  //get remark
  async getRemark(ekycId) {
    try {
      const remakList:any = await this.CRS.setGetData(this.REQ.BIND_REMARKS_FORKYCUSERS, { "ekycAppId": ekycId })
      if (remakList && remakList.length) {
        this.remark_feild_list = remakList;
        this.remark_feild = this.remark_feild_list[0].remark_field
        const param = {
          "ekycApplicationId": ekycId,
          "remark_fieldId": this.remark_feild
        }
        this.http.post(this.REQ.GET_ALLKYC_REMARKSBY_REMARKFIELDID, this.CRS.setRequestParam(param))
          .subscribe(
            (val: any) => {
              this.remarks = this.CRS.getResponse(val).sort((a, b) => a.remarkid - b.remarkid);
              this.applicationID = this.remarks[0].ekycApplicationId
              $("#processRemark").modal('show');
            }
          )
      }
    }
    catch {

    }

  }
  //get remark list
  async remarkList(ekycId, remark_feild) {
    this.remarks = [];
    const param = {
      "ekycApplicationId": ekycId,
      "remark_fieldId": remark_feild
    }
    try {
      const remarkDetails = await this.CRS.setGetData(this.REQ.GET_ALLKYC_REMARKSBYREMARK_FIELDID, param)
      if (remarkDetails) {
        this.remarks = remarkDetails.sort((a, b) => a.remarkid - b.remarkid);
        this.applicationID = this.remarks[0].ekycApplicationId
      }
    } catch {

    }
    finally {

    }
  }

  //Search new kyc data
  async onSearchChange(searchValue: string) {
    if (searchValue.length == 0 || searchValue == '') {
      this.nosearchdata = true
      this.searchlength = 0;
      this.cd.detectChanges();
      this.searchTextForkyc = ''
    }
    else {
      this.ekycData = []
      this.searchlength = 1;
      this.ngxLoader.start();
      const param = {
        "PanEmailMobClientid": searchValue.trim()
      }
      try {
        let details = await this.CRS.setGetData(this.REQ.SEARCH_ALL_CLIENTFORWEB, param)
        if (details) {
          this.ekycData = details
        }
      } catch (error) {
        this.ngxLoader.stop()

      }
      finally {
        this.ngxLoader.stop();
      }
    }
  }


  //implement for get rwmarkdata
  async getmodificationData(statusid: string, pageSize, pageNum) {
    this.isModificationActive = statusid;
    this.modificationData = [];
    this.searchlengthM = 0;
    this.ngxLoader.start();
    const param = {
      "RequestStatus": statusid,
      "KycUserId": this.userDetails.userId,
      "PageNumber": pageNum,
      "PageSize": pageSize,
    }
    try {
      let details = await this.CRS.setGetData(this.REQ.GET_REQUESTDETAILS_BYSTATUSFORKYC, param);
      if (details) {
        this.modificationData = details.responseList;
        this.mdpageCount = details.Count.RecordCnt;
        this.startTime();
        this.p = pageNum;
        this.ngxLoader.stop();
      }
    } catch (error) {
      this.ngxLoader.stop()

    }
    finally {
      this.ngxLoader.stop();
    }
  }

  //search modification data 

  async search(searchKey, pageSize, pageNum) {
    this.pageSize = pageSize;
    this.searchPage = pageNum;

    if (searchKey.length == 0 || searchKey == '') {
      this.searchlengthM = 0;
      this.cd.detectChanges();

    }

    else {

      this.searchlengthM = 1;
      this.modificationsearchData = [];
      this.modificationData = []

      this.ngxLoader.start();
      const param = {
        "SearchText": searchKey.trim(),
        "PageNumber": pageNum,
        "PageSize": pageSize,
      }
      try {
        let details = await this.CRS.setGetData(this.REQ.GET_MODIFICATION_REQUESTDETAILS_ONBOARDING, param);
        if (details) {
          this.modificationData = details.responseList;
          this.mdpageCount = details.Count.RecordCnt;
          this.nosearchdata = false
          this.p = pageNum;

        }
      } catch (error) {
        this.ngxLoader.stop();

      }
      finally {
        this.ngxLoader.stop();
      }
    }
  }


  startTime() {
    // if(this.searchlengthM == 0){
    for (let i = 0; i < this.modificationData.length; i++) {
      this.getdate = this.modificationData[i].RequestDate
      this.endDate = this.modificationData[i].RequestCompleteRejectDate ? this.modificationData[i].RequestCompleteRejectDate : 0
      const startDate = new Date(this.getdate.slice(3, 5) + "-" + this.getdate.slice(0, 2) + "-" + this.getdate.slice(6, 10) + " " + this.getdate.slice(11, 23))

      if (this.modificationData[i].Status == "Open") {
        this.today = new Date();
      }
      else {
        this.today = new Date(this.endDate.slice(3, 5) + "-" + this.endDate.slice(0, 2) + "-" + this.endDate.slice(6, 10) + " " + this.endDate.slice(11, 23))
      }

      this.diffTime = this.today.getTime() - startDate.getTime();
      const diffDays = Math.ceil(this.diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 1) {
        diffDays
      }
      else {
        diffDays - 1
      }
      this.convertMsToHM(this.diffTime)
      const diffDayTime = diffDays + ":" + this.convertMsToHM(this.diffTime);
      this.modificationData[i].class = this.diffTime > 7200000 && diffDays > 0 ? "text-danger" : "text-success"
      if (diffDays > 1) {
        this.dayCount = diffDays - 1
        this.modificationData[i].timer = this.dayCount + (this.dayCount > 1 ? " Days" : " Day")
      }
      else {
        this.modificationData[i].timer = this.convertMsToHM(this.diffTime)
      }
    }

  }

  padTo2Digits(num) {
    return num.toString().padStart(2, '0');
  }
  convertMsToHM(milliseconds) {
    let seconds = Math.floor(milliseconds / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    seconds = seconds % 60;
    minutes = seconds >= 30 ? minutes + 1 : minutes;
    minutes = minutes % 60;
    hours = hours % 24;
    return `${this.padTo2Digits(hours)}:${this.padTo2Digits(minutes)}`;
  }

  refreshData() {
    setTimeout(() => {
      this.startTime()
    }, 1000);
  }


  //get rejectRemark
  async rejectRemark(appId) {
    this.getData = [];
    this.loading = true;
    try {
      let details = await this.CRS.setGetData(this.REQ.GET_REQUESTDETAILS_BYREQUESTID, { "RequestId": appId });
      if (details) {
        this.remarkData = details.RejectedRemark
        this.remarkDateTime = details.RequestDate
        this.loading = false;
        $("#rejectRemark").modal('show');
      }
    } catch (error) {
      this.loading = false;

    }
    finally {
      this.loading = false;;
    }
  }
  
}
