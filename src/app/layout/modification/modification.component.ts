import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup, Validators, FormBuilder, PatternValidator, ReactiveFormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { HttpClient } from "@angular/common/http";
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { DatePipe } from '@angular/common';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CustomService } from 'src/app/shared/services/custom.service';
// import { runInThisContext } from 'vm';

@Component({
    selector: 'app-modification',
    templateUrl: './modification.component.html',
    styleUrls: ['./modification.component.scss'],
    standalone: false
})
export class ModificationComponent implements OnInit {
  p: number = 1;
  modificationForm = false;
  user;
  modificationList;
  getData: any ;
  getStatus;
  isActive: string;
  type: string;
  layoutId: any;
  oldAcHolderName: string;
  oldAcNum: string;
  oldMICR: string;
  oldBankName: string;
  oldBranch: string;
  bankOldCity: string;
  bankOldState: string;
  oldZipCode: string;
  oldIFSC: string;
  remark = '';
  enterRemark: boolean;
  remarkData: any[];
  searchData: any;
  searchKey: any
  searchOpen: boolean = false;
  nosearchdata: boolean = true;
  noModificationData: boolean = true;
  searchlength: number = 0;
  selectedRemark: any = "0";
  bankImg: boolean;
  adrs1: boolean;
  adrs2: boolean;
  rmFullName: any;
  rmBranch: any;
  rqType: any;
  segmentModal: boolean;
  openEsignedPDF: boolean;
  bankImg2: boolean;
  dormantModal: boolean;
  incomePFD: boolean;
  incomePFDsegment: boolean;
  openincomePDF: boolean;
  addincomePFD: boolean;
  bankPathPFD: boolean;
  bankPath2PFD: boolean;
  MTFStatus: any;
  isMTF: any;
  pageCount: any;
  pageCountArray: any = [];
  pageSize: any;
  searchPage: any;
  reportRequestId: any;
  frmDateReport: any;
  toDateReport: any;
  searchFromDateReport: any;
  searchToDateReport: any;
  searchByDateDataReport: any;
  tabActive: string;
  reportRequestType: any;
  futureDate: string;
  dormantDocPathPDF: boolean = false;
  frmDateMerger: any;
  toDateMerger: any;
  searchFromDateMerger: any;
  searchToDateMerger: any;
  mergerData: any = [];
  maxMonth: string;
  maxDay: string;
  defaultDate: string;
  mergerDate: string;
  isNomineeActive : number = 0;
  getAdditionalData: any = [];
  brokerageDoc: boolean = false;
  showNomineeimg: boolean = false;
  nomineeImgDoc: any;
  addressPDF1: boolean = false;
  addressPDF2: boolean = false;
  accountCloserPdf: boolean;
  segmentData: any = [];
  modificationType: any = '';
  pdfDocument: any;
  docTimestamp: number;
  filePath: any;
  fileType: null;
  isReport='mReport'
  loader: boolean;
  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient,
    private cd: ChangeDetectorRef,
    private ngxLoader: NgxUiLoaderService,
    private router: Router,
    private toastr: ToastrService,
    private Authentication: AuthenticationService,
    public Helper: HelperService,
    private datePipe: DatePipe,
    public CRS: CommonRequestService,
    private REQ: RequestEnumService,
    public CS: CustomService
  ) {
     this.CRS.downloadedFile.subscribe((res:any) => {
       //  
      //  this.showNomineeimg = true
      if(res.fileType == 'pdf'){
        this.nomineeImgDoc = res.file;
        // this.openEsignedPDF = true
        window.open(this.nomineeImgDoc, '_blank')
      } else {
        this.nomineeImgDoc = res;
        this.showNomineeimg = true
      }
     });

     this.CS.notificationAction.subscribe((res: any)=>{
      if(res){
        this.modificationData('Open', 25, 1);
      }
     })

   }

  ngOnInit() {
    this.user = this.CRS.decryptService('userDetail', true);
    this.modificationData('Open', 25, 1);
    this.OnStatusClick('Modification');
    this.reportRequestType = '';
    this.futureDate = this.Helper.disabledFutureDate();
    this.defaultDate = this.getCurrentDate()
  }
  getCurrentDate() {
    const dtToday = new Date();
    let month = dtToday.getMonth() + 1;
    let day = dtToday.getDate();
    let year = dtToday.getFullYear();
    if (month < 10) {
      this.maxMonth = '0' + month.toString();
    } else {
      this.maxMonth = month.toString()
    }
    if (day < 10) {
      this.maxDay = '0' + day.toString();
    } else {
      this.maxDay = day.toString()
    }
    return this.mergerDate = year + '/' + this.maxMonth + '/' + this.maxDay;
  }

  //Implement for search request 
  async search(searchKey, pageSize, pageNum) {
    this.pageSize = pageSize;
    this.searchPage = pageNum;
    if (searchKey.length == 0 || searchKey == '') {
      this.searchlength = 0;
      this.cd.detectChanges();

    }
    else {
      this.searchlength = 1;
      this.modificationList = [];

      this.ngxLoader.start();
      const param = {
        "SearchText": searchKey.trim(),
        "PageNumber": pageNum,
        "PageSize": pageSize,
      }
      try {
        // Await the saveData function to complete
        const detail = await this.CRS.setGetData(this.REQ.GET_MODIFICATION_REQUESTDETAILS_ONBOARDING, param);
        // Check if the response contains data
        if (detail) {
          this.modificationList = detail.responseList
          this.nosearchdata = false
          this.ngxLoader.stop();
        } else {
          // Display an error message if no data was returned
          this.toastr.error(detail.Message);
        }
      } catch (error) {
        this.ngxLoader.stop()

      }
    }
  }

  closeForm() {
    this.modificationForm = false
  }

  get m() { return this.modifyForm.controls; }
  modifyForm = this.formBuilder.group({
    rqType: [''],
    rmFullName: [''],
    rmBranch: [''],
    segmentStock: [''],
    segmentEquity: [''],
    segmentCommodity: [''],

    MTFStatus: [''],
    isMTF: ['']



  })


  remarkForm = this.formBuilder.group({
    remark: ['', Validators.required],
  })
  get r() { return this.remarkForm.controls; }
  //impliment for get modification list
  async modificationData(statusid: string, pageSize, pageNum) {
    this.isActive = statusid;
    this.pageSize = pageSize;
    this.modificationList = [];
    this.searchlength = 0;
    this.ngxLoader.start();
    const param = {
      "RequestStatus": statusid,
      "KycUserId": this.user.userId,
      "PageNumber": pageNum,
      "PageSize": pageSize,
      'RequestTypeId': this.modificationType ? this.modificationType : 0

    }
    try {
      // Await the saveData function to complete
      const detail = await this.CRS.setGetData(this.REQ.GET_REQUESTDETAILS_BYSTATUSFORKYC, param);
      // Check if the response contains data
      if (detail) {
        this.ngxLoader.stop()
        this.modificationList = detail.responseList;
        this.pageCount = detail.Count.RecordCnt;

        this.p = pageNum;
        this.ngxLoader.stop();
      } else {
        // Display an error message if no data was returned
        this.toastr.error(detail.Message);
      }
    } catch (error) {
      this.ngxLoader.stop()

    }
  }

  //Implement for check current tab
  OnStatusClick(statusid: string,) {
    this.tabActive = statusid;
  }

  //implement for show request detail

  openForm(appId, i, requestType) {
    this.ngxLoader.start()
    this.getData = [];
    this.http.post(this.REQ.GET_REQUESTDETAILS_BYREQUESTID, this.Authentication.setRequestParam({ "RequestId": appId })).subscribe(
      (val: any) => {
        this.ngxLoader.stop()
        const detail = this.CRS.getResponse(val)
        if (detail) {
          this.getData = detail;
          this.layoutId = appId;
          this.type = requestType;
          this.MTFStatus = this.getData.MTFstatus;
          this.isMTF = this.getData.IsMTF;

          /** Set flags based on the PDF check for each file path */
          this.addincomePFD = this.isPdf(this.getData.IncomeProofPath);
          this.accountCloserPdf = this.isPdf(this.getData.AddonsDocumentPath);
          this.bankPathPFD = this.isPdf(this.getData.BankPath);
          this.bankPath2PFD = this.isPdf(this.getData.BankPath2);
          this.dormantDocPathPDF = this.isPdf(this.getData.DormantDocPath);
          this.addressPDF1 = this.isPdf(this.getData.AddressPath1);
          this.addressPDF2 = this.isPdf(this.getData.AddressPath2);
          this.incomePFDsegment = this.isPdf(this.getData.AddonsDocumentPath);

          /** Handle segment data if the request type is 'Exchange Opt-Out' */
          if (this.getData.RequestTypeName === 'Exchange Opt-Out') {
            const segmentReason = this.getData.ReasonForChange.split('|');
            const segmentsName = this.getData.SegmentName.split('|');
            this.segmentData = segmentsName.map((name, index) => ({
              name,
              reason: segmentReason[index],
            }));
          } else {
            this.segmentData = [];
          }

          this.modificationForm = true;

          /** Set RM Detaills */
          this.rmFullName = detail.RMFullName;
          this.rmBranch = detail.RMBranch;
          this.rqType = detail.RequestTypeName;

          /** GET MODIFY REMARK */
          this.getModifyRemarks(appId);
          
          // end of the call to requestType
          if (requestType == 'Add Nominee') {
            this.isNomineeActive = 0
            this.getNominee()
          }
        }
      },
      (error) => {
        this.ngxLoader.stop()
        console.log(error);
      }
    );
  }

  /** Helper function to check if a File extension a PDF file */
  isPdf(filePath: string): boolean {
      return !!filePath && filePath.toLowerCase().includes('.pdf');
  }

  /** */
  getModifyRemarks(appId){
    this.remarkData = [];
    const param = { "RequestTypeId": this.getData.RequestTypeId }
    this.http.post(this.REQ.GET_MODIFY_REMARKMASTER, this.Authentication.setRequestParam(param))
      .subscribe((val: any) => {
          this.remarkData = this.CRS.getResponse(val);
          var remarksArray = [];
          this.remarkData.forEach(function (remark) {
            var remarkObj = {
              RemarkId: remark.RemarkId,
              Remark: remark.Remark,
              ModificationTypeId:
                remark.ModificationTypeId,
              RequestId: appId,
            };
            remarksArray.push(remarkObj);
          });
          this.remarkData = remarksArray;
        },
        (error) => {
          console.log(error);
        }
      );
  }

  //Implement for get nominee detail
  async getNominee() {
    this.getAdditionalData = [];
    const param = {
      "ekycApplicationId": this.getData.EkycId,
      "KeyFor": "Modification",
      "RequestId": this.getData.RequestId
    }
    try {
      const detail = await this.CRS.setGetData(this.REQ.GET_NOMINEE_DETAILS, param);
      this.getAdditionalData = detail ? detail.NomineeDetails : []
    } catch (error) {
      this.ngxLoader.stop()

    }
  }


  removeStorage() {

    localStorage.removeItem("appId");
    this.modificationForm = false;
  }

  //implement for modification approve request
  async requestStatus(status) {
    this.ngxLoader.start();
    this.getStatus = [];
    const paramdata = {
      "RequestId": this.getData.RequestId,
      "RequestStatus": status,
      "KycUserId": this.user.userId,
      "RejectedRemark": this.remark,
    }
    try {

      this.getStatus = await this.CRS.setGetData(this.REQ.COMPLETE_ANDREJECT_REQUESTBYKYC, paramdata);
      if (this.getStatus) {
        if (status == "Complete" && this.getStatus.ResponseStatus) {
          this.toastr.success(this.getStatus.ResponseMsg, 'Success!');
        }
        else {
          this.toastr.error(this.getStatus.ResponseMsg, 'Rejected!');
        }
        this.enterRemark = false;
        if (this.searchlength) {
          this.search(this.searchKey, this.pageSize, this.searchPage)
        }
        else {
          this.modificationData(this.isActive, this.pageSize, this.p)
        }

      }
      this.ngxLoader.stop()
    } catch (error) {
      this.ngxLoader.stop()
    }
  }


  addRemark() {
    this.enterRemark = true
  }

  setValue() {
    this.selectedRemark = this.remark;
  }

  //implement for get reject message
  async rejectRemark(remarkObj: any) {
    this.selectedRemark = this.remarkData.filter(
      (value) => value.RemarkId === parseInt(remarkObj)
    );
    var selectedRemarkObj = this.selectedRemark[0];

    if (!selectedRemarkObj) {
      this.toastr.error('Please select reject remark');
      return
    }

    let paramdata = {
      RequestId: selectedRemarkObj.RequestId,
      KycUserId: this.user.userId,
      RequestStatus: "Reject",
      RejectedRemark: selectedRemarkObj.Remark,
      RejectedRemarkId: selectedRemarkObj.RemarkId,
    };
    if (selectedRemarkObj.RemarkId == 12) {
      paramdata.RejectedRemark = this.remark;
    } else {
      paramdata.RejectedRemark =
        selectedRemarkObj.Remark;
    }
    this.loader = true
    try {

      let remarkStatus = await this.CRS.setGetData(this.REQ.COMPLETE_ANDREJECT_REQUESTBYKYC, paramdata);
      if(remarkStatus){
        this.toastr.success(remarkStatus.ResponseMsg,"Success!"
        );
        this.enterRemark = false;
          if (this.searchlength) {
            this.search(this.searchKey, this.pageSize, this.searchPage)
          }
          else {
            this.modificationData(this.isActive, this.pageSize, this.p)
          }
      }
      this.ngxLoader.stop()
    } catch (error) {
      this.ngxLoader.stop()
      this.enterRemark = false;
    }
    finally{
      this.remarkForm.reset()
      this.loader = false
    }
  }

  showOtherInput: boolean = false;

  onSelect(value) {
    if (value === "12") {
      this.showOtherInput = true;
      this.remarkForm.get("remark").enable();
    } else {
      this.showOtherInput = false;

      this.remarkForm.get("remark").disable();
    }
  }

  //implement for get list and download modification report
  async modificationReport(Isexport, pageSize, pageNum) {
    if (!Isexport) {
      this.pageSize = pageSize;
    }
    this.ngxLoader.start();
    const param = {
      "UserId": this.user.userId,
      "RequestTypeId": this.reportRequestType,
      "IsExport": Isexport,
      "PageNumber": pageNum,
      "PageSize": pageSize,
      "FromDate": this.frmDateReport ? this.datePipe.transform(this.frmDateReport, 'yyyy/MM/dd') : null,
      "ToDate": this.toDateReport ? this.datePipe.transform(this.toDateReport, 'yyyy/MM/dd') : null,
    }

    try {
      this.ngxLoader.start();
      const url = this.isReport=='rReport' ?  this.REQ.GET_MODIFICATION_REJECTION_REPORTANDEXPORT: this.REQ.GET_MODIFICATION_REPORTANDEXPORT
      const report = await this.CRS.setGetData(url, param);
      if (!Isexport) {
        if (report.responseList && report.responseList.length > 0) {
          this.searchByDateDataReport = report.responseList;
          this.pageCount = report.Count.RecordCnt
        }
        else {
          this.searchByDateDataReport = null;
        }
        this.p = pageNum;
      }
      else {
        if (report.ExcelFile.FilePath) {
          let element = document.createElement('a');
          element.setAttribute('href', report.ExcelFile.FilePath);
          element.style.display = 'none';
          document.body.appendChild(element);
          element.click();
          document.body.removeChild(element);
        }
        else {
          this.toastr.error(report.ExcelFile.Result);
        }
      }
    } catch (error) {
      this.ngxLoader.stop()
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
  }

  resetMergerForm() {
    this.mergerData = [];
    this.frmDateMerger = '';
    this.toDateMerger = '';
  }

  //implement for download merger report

  async downloadPDF() {
    let param = {
      "FromDate": this.frmDateMerger ? this.datePipe.transform(this.frmDateMerger, 'yyyy/MM/dd') : this.datePipe.transform(this.defaultDate, 'yyyy/MM/dd'),
      "ToDate": this.toDateMerger ? this.datePipe.transform(this.toDateMerger, 'yyyy/MM/dd') : this.datePipe.transform(this.defaultDate, 'yyyy/MM/dd'),
    }
    try {
      this.ngxLoader.start();
      const downloadData = await this.CRS.setGetData(this.REQ.REPORT_FORE_QCOM, param);
      if (downloadData.FilePath) {
        let element = document.createElement('a');
        element.setAttribute('href', downloadData.FilePath);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      }
      else {
        this.toastr.error(downloadData.Result);
      }
    } catch (error) {
      this.ngxLoader.stop()
    }
    finally {
      this.ngxLoader.stop();
    }

  }

  OnnomineeClick(statusid) {
    this.isNomineeActive = statusid;
  }
  //image
  openDocument(doc) {
    this.showNomineeimg = true
    this.nomineeImgDoc = doc
  }

  //implement for open in PDF document
  openPDFdocument(doc:any){
    this.openEsignedPDF = true;
    this.pdfDocument = doc
  }

  downloadFile(base64) {
    const a = document.createElement('a');
    a.href = base64;
    a.download = 'eSign PDF';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

}
