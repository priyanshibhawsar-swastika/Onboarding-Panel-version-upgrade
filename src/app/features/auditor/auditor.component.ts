import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import {environment} from 'src/environments/environment'
declare var $: any;
@Component({
    selector: 'app-auditor',
    templateUrl: './auditor.component.html',
    styleUrls: ['./auditor.component.scss'],
    standalone: false
})
export class AuditorComponent implements OnInit {
  @Input() searchText;
  @Output() searchModelChange: EventEmitter<any> = new EventEmitter();
  viewMode: string;
  searchdata: any = [];
  nosearchdata: boolean = true;
  searchlength: number = 0;
  statusId: number = 6;
  pageNumber: number = 1;
  pageSize: number = 25
  pageCount: any;
  pageCountArray: any = [];
  p: number = 1
  ekycID: any;
  docList: any = [];
  openDoc: boolean;
  customerName: any;
  IPVDetails: any = [];
  userDetails: any;
  ekycData: any = []
  filePath: any;
  fileType: null;
  currentInd = 0;
  tabActive = 'accountOpen';
  frmDateReport: any;
  toDateReport: any;
  reportRequestType: any;
  submitted: boolean;
  searchKey:any;
  accountSearchOpen: boolean = false;
  clientCodeSearchOpen: boolean = false;
  modificationRequestType:any = 0
  modificationData: any = [];
  modpageCount: any;
  mPageSize: number = 25;
  docEkycid: any;
  constructor(private ngxLoader: NgxUiLoaderService, public CRS: CommonRequestService,
    private cd: ChangeDetectorRef, public Helper: HelperService, private REQ: RequestEnumService, private datePipe: DatePipe, private toastr: ToastrService,
    private http: HttpClient
  ) {
    this.CRS.downloadedFile.subscribe((res: any) => {
      if (res.fileType == 'pdf') {
        this.filePath = res.file;
        this.fileType = res.fileType;
      } else {
        this.filePath = res;
        this.fileType = null;
      }
    })
  }

  ngOnInit() {
    this.viewMode = 'tab4';
    this.getAuditorData(this.statusId, this.pageNumber, this.pageSize);
    this.userDetails = this.CRS.decryptService('userDetail', true);
  }

  //implement for get auditor list
  async getAuditorData(satusId, pageNumber, pageSize) {
    this.ngxLoader.start();
    this.statusId = satusId;
    this.pageSize = pageSize;
    const param = {
      "StatusId": satusId,
      "PageNumber": pageNumber,
      "PageSize": pageSize
    }
    this.pageCountArray = [];
    this.searchlength = 0;
    try {
      const auditorList: any = await this.CRS.setGetData(this.REQ.GET_ALLAPPLICATION_DETAILSPAGEWISE, param)
      if (auditorList) {
        this.ekycData = auditorList.responseList;
        this.pageCount = auditorList.Count.RecordCnt;
      }
    } catch {
      this.ngxLoader.stop();
    } finally {
      this.ngxLoader.stop();
    }
  }

  //Implement for check current tab
  OnStatusClick(statusid: string,) {
     this.resetForm()
    this.tabActive = statusid;
    if(statusid=='Modification'){
        this.getModification(1,25)
        this.resetMoData()
    }
   
  }



  openPdf(openpdf) {
    window.open(openpdf, '_blank');
  }
  //implement for search auditor
  async onSearchChange(searchValue: string) {
    const query = (searchValue || '').trim();
    this.p = 1;

    if (!query) {
      this.nosearchdata = true
      this.searchlength = 0;
      this.searchText = '';
      await this.getAuditorData(this.statusId, 1, this.pageSize);      
      this.cd.detectChanges();

    }
    else {
      this.searchlength = 1;

      this.ngxLoader.start();
      const param = {
        "PanEmailMobClientid": query
      }
      try {
        const searchAuditor = await this.CRS.setGetData(this.REQ.SEARCH_ALL_CLIENTFORWEB, param)
        if (searchAuditor) {
          this.ekycData = searchAuditor
          this.nosearchdata = false
          this.ngxLoader.stop();


        }
      } catch { this.ngxLoader.stop(); }
      finally { this.ngxLoader.stop() }

    }
  }

  async getDocuments(e) {
    this.ngxLoader.start();
    this.customerName = e.CustomerName
    const param = {
      "EkycId": e.eKycApplicationId,
    }

    try {
      // const documentList = await this.CRS.setGetData(this.REQ.GET_DOCUMENTS_BY_EKYCID, param);
      // console.log(documentList)
      // if (documentList) {
      //   this.ngxLoader.stop();
      //   this.docList = documentList.Documents;
      //   this.currentInd = 0;
      //   this.filePath = null;
      //   this.CRS.getKycDocumentsNew(this.docList[0].documentBaseUrl + this.docList[0].documentUrl, 'Auditor', e.eKycApplicationId)
      //   $('#openDocNew').modal('show');
      //   // $('#blogCarousel').carousel({
      //   //   interval: false,
      //   // });
      //   console.clear();
      // }

       this.http.post(environment.newKYCAPI + this.REQ.GET_DOCUMENTS_BY_ID, this.CRS.setRequestParam({
          ekycId: e.eKycApplicationId,sourceId: 1
        })).subscribe((res: any) => {
          const documentList = this.CRS.getAPIResponse(res);
          this.docList = (documentList.documents || []).filter(
          (doc: any) =>
            !['Risk_disclosure_Mobile', 'Risk_disclosure_Website']
              .includes(doc.documentType)
          );
          this.docEkycid = documentList.ekycId
          this.currentInd = 0;
          this.CRS.getKycDocumentsNew(this.docList[0].documentUrl, 'Auditor', e.eKycApplicationId)
          $('#openDocNew').modal('show');
          console.clear();
        })
    } catch { }
    finally { this.ngxLoader.stop(); }
  }

// calling api for download pdf for new accounts
downloadAccountDoc(path: string, docType: string, ekycid: number) {
  if (typeof path !== 'string' || !path.trim()) {
    this.toastr.error('PDF is not available');
    return;
  }

  const fileName = path.split(/[\\/]/).pop();
  if (!fileName) {
    this.toastr.error('PDF is not available');
    return;
  }

  this.CRS.getKycDocumentsNew(fileName, docType, ekycid);
}


  getIPVDtls(IPV) {
    this.IPVDetails = IPV;
    $('#IPVModal').modal('show');
  }

  //implement for download modification report

  async downloadReport(downloadReport:any) {
    console.log(downloadReport)
    this.ngxLoader.start();
    const param = {
      "UserId": this.userDetails.userId,
      "RequestTypeId": downloadReport == 'mdReport'  ? this.reportRequestType : null,
      "IsExport": 1,
      "PageNumber": 0,
      "PageSize": 0,
      "FromDate": this.frmDateReport ? this.datePipe.transform(this.frmDateReport, 'yyyy/MM/dd') : null,
      "ToDate": this.toDateReport ? this.datePipe.transform(this.toDateReport, 'yyyy/MM/dd') : null,
    }

    try {
      this.ngxLoader.start();
      const report = await this.CRS.setGetData(downloadReport == 'mdReport' ? this.REQ.GET_MODIFICATION_REPORTANDEXPORT : this.REQ.GET_AUTHORIZE_REPORTAND_EXPORT, param);
      if (report.ExcelFile.FilePath) {
        let element = document.createElement('a');
        element.setAttribute('href', report.ExcelFile.FilePath);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      }
      else {
        this.toastr.error(report.ExcelFile.Result == 'success' ? 'No data found' : report.ExcelFile.Result);
      }

    } catch (error) {
    }
    finally {
      this.ngxLoader.stop();
    }

  }


    //reset form
  resetForm() {
    this.reportRequestType = '';
    this.frmDateReport = '';
    this.toDateReport = '';
    this.submitted = false
  }


    //implement for get modification list
  async getModification( pageNumber, pageSize) {
    this.ngxLoader.start();
    this.mPageSize = pageSize;
    this.p = pageNumber;
    const param = {
      RequestTypeId: this.modificationRequestType,
      SearchText: this.searchKey || '',
      PageNumber: pageNumber,
      PageSize: this.mPageSize
    }
    try {
      const modificationList: any = await this.CRS.setGetData(this.REQ.MODIFICATION_COMPLETED_REQUEST, param)
      if (modificationList) {
        this.modificationData = modificationList.ResponseList;
        this.modpageCount = modificationList.Count.RecordCnt;  // total records from API
      }
    } catch {
    } finally {
      this.ngxLoader.stop();
    }
  }

  //reset modification filter
  resetMoData(){
    this.modificationRequestType=0;
    this.searchKey='';
  }

}
