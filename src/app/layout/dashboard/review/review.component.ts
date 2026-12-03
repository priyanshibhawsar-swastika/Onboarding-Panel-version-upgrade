import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ShowFormService } from '../show-form.service';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Router } from "@angular/router";
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { environment } from 'src/environments/environment';
declare var $: any;
@Component({
    selector: 'app-review',
    templateUrl: './review.component.html',
    styleUrls: ['./review.component.scss', '../upload-doc/upload-doc.component.scss', './../dashboard_form.css'],
    standalone: false
})

export class ReviewComponent implements OnInit {
  review_data: any = [];
  review: any = [];
  doc = [];
  aadhar_back = "";
  aadhar_front = "";
  pan = "";
  bank_statement = "";
  noAadhar = "true";
  docUpload = "false";
  firstUpload: boolean = false;
  secondUpload: boolean = false;
  thirdUpload: boolean = false;
  fourthUpload: boolean = false;
  fifthUpload: boolean = false;
  sixthUpload: boolean = false;
  seventhUpload: boolean = false;
  eightUpload: boolean = false;
  ninthUpload: boolean = false;
  openClientFeedbackPopup: boolean = false
  pod_rejected: boolean = false;
  element: HTMLImageElement;
  openDispatchDetails: any;
  fileArray: any[];
  fileList: any = [];
  closeResult: string;
  rejected: boolean = false;
  fileCheque: File;
  userType;
  userDetail;
  unlockEsign = false;
  getOfflineDocs: any = [];
  //StageArray: any = [];
  buttonDisable: boolean = false;
  /////////////// For KYC ////////////////
  DownloadSignedFromForKYC: any = [];
  SignedFromForKYC: any;
  unSignedFromForKYC: any;
  public IsAnyrejected: boolean = false;
  IsBtnStageChecked: boolean = false;
  docs: any;
  Pan: any;
  Cancelled_Cheque: any;
  ITR: any;
  Salary_Slip: any;
  photo: any;
  Signature: any;
  AdditionalDocument1: any;
  AdditionalDocument2: any;
  document_image_array: any;
  allOfflineDocs: any;
  viewUnsignedPdf: any;
  pageNo: number;
  dispatchProof: any = [];
  couriername: any;
  TrackingId: any;
  Note: any;
  remarksSend = '';
  remarks;
  isRejected: boolean = false;
  // rejected: Number;
  feild_id;
  remarkList = [];
  remarkBySignalR;
  aadhar_data;
  remarks_update = [];
  updatedRemark = [];
  name = '';
  latestRemark;
  aadhar_comment_read;
  singleArray: any[];
  rejectstatus: any;
  btndisabled: boolean;
  latest_messageId: any;
  // imageData = this.getOfflineDocs;
  pod_comment_read: boolean;
  verify_comment_read: boolean;
  verify_rejected: boolean;
  kraForm: FormGroup;
  modalKraPDF: boolean;
  kraUserData: any = [];
  kraPDFData: any = [];
  kraPDFUrl: any;
  segmentDetails: any = [];
  segment_data: any = [];
  commodity: boolean = false;
  equity: boolean = false;
  stock: boolean = false;
  selectedSegments: any;
  plan: any;
  segment2: any;
  segment1: any;
  segment3: any;
  ekyAddress: any = [];
  basicDetails: any = [];
  bankDetail: any = [];
  guardianPanDetail: any = [];
  guardianBasicDetails: any = [];
  guardianAddressDetails: any = [];
  stock_delivery: any;
  stock_delivery_slot: any;
  stock_intraday: any;
  description: any;
  commodities_option_slot: any;
  brokerage_image: any;
  stock_intraday_slot: any;
  brokerage_future: any;
  brokerage_option: any;
  brokerage_option_slot: any;
  currency_future_slot: any;
  currency_future: any;
  commodities_future: any;
  currency_option: any;
  currency_option_slot: any;
  commodities_future_slot: any;
  brokerageArray: any;
  derivatives: any;
  currency: any;
  brokerage_future_slot: any;
  commodities_option: any;
  verified: boolean = false;
  additionalDetails: any = [];
  authorizMessage: any;
  leadDetail: any = []
  reviewDetails: any = [];
  loader: boolean;
  commodities:any
  regulatoryDetails: any = [];
  constructor(private mark: MarkedService, private http: HttpClient,
    private show: ShowFormService,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private toaster: ToastrService,
    public CRS: CommonRequestService,
    private REQ: RequestEnumService,
    public cd: ChangeDetectorRef,
    private globalArray: GlobalStageArrayService,
    private CRMS: CommonRemarkService,
    public Helper: HelperService) {
    this.leadDetail = this.CRS.decryptService('leadDetail', true);


  }


  ngOnInit() {
    this.kraForm = this.formBuilder.group({
      pageNumber: ['', [Validators.required, Validators.pattern('^[0-9]+(,[0-9]+)*$')]],
      loading: [false]
    })
    this.review_data = this.CRS.decryptService('commonInfo', true)
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(10);
    this.userDetail = this.CRS.decryptService('userDetail', true)
    this.userType = this.userDetail.userDept;

    // For KYC Users
    this.DownloadSignedFrom();
    this.GetIsRejectedRemarksByAppId();
    this.segmentDetail()
    this.bankDetails()
    this.getBrokerageData()
    this.getBasicDetails();
    this.getAddress()
    this.getRegulatory()
    if (this.leadDetail.AccountType === 'MINOR') {
      this.getGuardianPanDetails();
      this.getGuardianBasicDetails();
      this.getGuardianAddress();
    }
    

  }



  async DownloadSignedFrom() {
    this.pageNo = 1;
    try {

      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_SIGNED_FORMURL, { eKYCId: this.review_data.eKycId })
      if (detail) {
        this.DownloadSignedFromForKYC = detail;
         this.viewUnsignedPdf = detail.unSignedUrl;
        if (this.review_data.status == 'Review') {
          this.unSignedFromForKYC = detail.unSignedUrl;

        }
        else {
          this.SignedFromForKYC = detail.signedUrl;
        }

      }
      else {
        this.DownloadSignedFromForKYC = []
      }

    }
    finally { }
     if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
  }




  async GetIsRejectedRemarksByAppId() {
    try {

      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_ISREJECTED_REMARKSBYAPPID, { "ekycId": this.review_data.eKycId })
      this.IsAnyrejected = detail;

    }
    finally { }
  }

  openInNew(url) {
    // window.open(url, "_blank");
  }

  eKycRejectedByAppId() {
    this.loader = true
    const rejparam = {
      "eKycAppId": this.review_data.eKycId,
      "StatusId": "4",
      "UserId": this.userDetail.userId
    };
    this.http.post(this.REQ.CHANGE_STATUS_REJECT, this.CRS.setRequestParam(rejparam))
      .subscribe(
        (res: any) => {
          const detail = this.CRS.getResponse(res)
          this.loader = false
          if (detail) {
            this.modalService.dismissAll();
            this.show.changeStatus.emit(true);
          }
        },
        error => {
          this.loader = true
          console.log(error)
        }
      )
  }

  acceptEkycId() {

    const rejparam = {
      "eKycAppId": this.review_data.eKycId,
      "StatusId": "8",
      "UserId": this.userDetail.userId
    };
    this.http.post(this.REQ.CHANGE_STATUS_PENDINGESIGN, this.CRS.setRequestParam(rejparam))
      .subscribe(
        (val: any) => {
          const detail = this.CRS.getResponse(val)
          if (detail) {
            this.show.changeStatus.emit(true);
          }
          else {
            alert("Error");
          }
        },
        error => {
          console.log(error)
        }
      )
  }


  readyToDispatch() {

    const rejparam = {
      "eKycAppId": this.review_data.eKycId,
      "StatusId": "9",
      "UserId": this.userDetail.userId
    };
    this.http.post(this.REQ.CHANGE_STATUS_READYTODISPATCH, this.CRS.setRequestParam(rejparam))
      .subscribe(
        (res: any) => {
          if (this.CRS.getResponsDetail(res)) {
            // window.location.reload();
            this.show.changeStatus.emit(true);
          }
          else {
            alert("Error");
          }
        },
        error => {
          console.log(error)
        }
      )
  }



  async segmentDetail() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_SEGMENT_DETAILS, { eKYCId: this.review_data.eKycId });
      if (details) {
        this.segment_data = details.customersegment;
        if (this.segment_data) {
          for (let i = 0; i < this.segment_data.length; i++) {
            if (this.segment_data[i].segmentName == "Standard" || this.segment_data[i].segmentName == "Pro" || this.segment_data[i].segmentName == "Ultimate") {
              this.plan = this.segment_data[i].segmentName;
            }
            if (this.segment_data[i].segmentName == "Commodity Derivatives") {
              this.segment2 = "Commodity Derivatives";
            }
            if (this.segment_data[i].segmentName == "Stocks And Mutual Funds" || this.segment_data[i].segmentName == "Stocks And Mutual Funds/SLBM") {
              this.segment1 = "Stocks And Mutual Funds/SLBM";
            }
            if (this.segment_data[i].segmentName == "Equity And Currency Derivatives") {
              this.segment3 = "Equity And Currency Derivatives";
            }
          }
        }
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }

    }
    catch { }

  }


  async bankDetails() {
    try {
      this.bankDetail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_BANK_DETAILS, { eKYCId: this.review_data.eKycId })
      if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
    }
    catch (error) { }
  }


  toggleEditable(event) {

    if (event.target.checked) {
      this.buttonDisable = true;
    }
    if (!event.target.checked) {
      this.buttonDisable = false;
    }
  }


  confirmAuthorize() {
    $('#confirmAuthorize').modal('show');
  }
  checked(stage) {
    this.verified = true
    if (this.review_data.status == "Review") {
      this.unlockEsign = true;
    }
    else {
      this.CRMS.checkStage(this.review_data.eKycId, stage, this.userDetail.userId, 0).then(
        (val: any) => {

          this.CRMS.updateCommonInfo(parseInt(stage))
          //implement for update stage array
          this.CRMS.updateStageArray(parseInt(stage), true)

          this.mark.changeMessage("reviewChecked");
          // this.show.changeMessage("televerification");
          this.eKycAcceptedByAppId(6, 11)

        },
        error => {
          this.verified = false;
          console.log(error)
        }
      )
    }


  }

  eKycAcceptedByAppId(status, stage) {
    this.verified = true;
    const rejparam = {
      "eKycAppId": this.review_data.eKycId,
      "statusId": status,
      "userId": this.userDetail.userId,
      'clientCode': this.review_data.clientCode
    };
    this.http.post(this.REQ.CHANGE_STATUS_AUTHORIZE, rejparam)
      .subscribe(
        (res: any) => {
          this.verified = false;
          if (!res.isError) {
            const param = {
              "EkycAppId": this.review_data.eKycId,
              "StageId": stage,
              "KycUserId": this.userDetail.userId,
              "IsRejected": 0,
              "eKYCId": this.review_data.eKycId,
            };
            this.toaster.success(res.Result ? res.Result.responseMessage : res.ResponseException.ExceptionMessage);
            this.http.post(this.REQ.CHECK_STAGE_FORKYCUSER, this.CRS.setRequestParam(param))
            this.CRMS.checkStage(this.review_data.eKycId, stage, this.userDetail.userId, 0).then(
              (val: any) => {
                this.verified = false;
                let item = this.CRS.decryptService('commonInfo', true);
                item['stageId'] = stage;
                item['kycUserNextStage'] = stage;
                this.CRS.encryptService('commonInfo', item);
                //SET IsChecked True When Click Checked
                this.globalArray.setStageArrayHide(stage, true);
                this.globalArray.setStageArrayEnabled(stage, true);
                this.globalArray.setStageArrayHighlight(stage);
                this.mark.changeMessage("reviewChecked");
                this.show.changeStatus.emit(true);
                //   setTimeout (() => {
                //     window.location.reload();
                // }, 3000);
              },
              error => {
                this.verified = false;
                this.authorizMessage = error.error.ResponseException.exceptionMessage;
                if (!this.cd['destroyed']) {
                  this.cd.detectChanges();
                }
                $('#accoutAuthorized').modal('show')
                //this.toaster.error(error.message)
              }
            )

          }
          else {
            this.verified = false;
            this.authorizMessage = res.Result ? res.Result.responseMessage : res.ResponseException.ExceptionMessage;
            if (!this.cd['destroyed']) {
              this.cd.detectChanges();
            }
            $('#accoutAuthorized').modal('show')
            //this.toaster.error(res.data.ResponseMessage);
          }
        },
        error => {
          this.verified = false;
          this.authorizMessage = error.error.ResponseException.exceptionMessage;
          if (!this.cd['destroyed']) {
            this.cd.detectChanges();
          }
          $('#accoutAuthorized').modal('show')
          //this.toaster.error(error.message)
        }
      )
  }
  //account Authorize
  accountAuthorize() {
    $('#accoutAuthorized').modal('hide')
    //   setTimeout (() => {
    //     window.location.reload();
    //  }, 500);
  }
  openRejectedFrom(content) {
    this.modalService.open(content, {
      ariaLabelledBy: 'modal-basic-title',
      centered: true,
      size: 'lg',
      windowClass: 'reject-application-modal'
    }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  openOfflinedoc(openimageviewver) {
    // this.modalService.open(openimageviewver, {size: 'lg', windowClass: 'modal-xl'});
    this.openClientFeedbackPopup = true;
    // this.getImage();
  }

  noaadhar() {
    this.noAadhar = "true";
  }



  openUploadForm() {
    this.docUpload = "true";
  }



  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }




  getSidebarClass(feildId) {
    this.remarks = this.review_data.unreadRemarks;
    if (this.remarks == null) {
      return null
    }
    if (feildId == 44) {
      if (this.pod_comment_read == true) {
        return "";
      }
    }
    if (feildId == 43) {
      if (this.verify_comment_read == true) {
        return "";
      }
    }

    if (this.remarks.find(x => x.remark_field == feildId && x.remarkBy != this.userDetail.userId)) {
      return "new_comment";
    }


    else
      return "";
  }

  resolveStatus(feildId) {
    this.remarks = this.review_data.unreadRemarks;
    const param = {
      "ekycApplicationId": this.review_data.eKycId,
      "remarkfieldId": feildId,

    };

    this.http.post(this.REQ.RESOLVED_KYC_REMARKSSTATUS, this.CRS.setRequestParam(param))
      .subscribe(
        (val: any) => {
          if (feildId == 44) {
            this.pod_rejected = false;
          }
          if (feildId == 43) {
            this.verify_rejected = false;
          }
          this.remarks.find(x => {
            if (x.remark_field == feildId && x.isReject) {
              x.isReject = false;
            }

          })
        },
        error => {
          console.log(error)
        }
      )
  }
  getSidebarClassRejected(feildId) {
    this.remarks = this.review_data.rejectedRemarks;
    if (this.remarks == null) {
      return null
    }
    if (this.remarks.find(x => (x.remark_field == feildId && x.isReject) || this.pod_rejected == true || this.verify_rejected == true)) {

      return "closeTrue";
    }


    else
      return "";
  }

  getSidebarAccepted(feildId) {
    this.remarks = this.review_data.rejectedRemarks;


    if (this.remarks == null) {
      return null
    }
    if (this.remarks.find(x => (x.remark_field == feildId && x.isReject == true))) {

      return "removereject";
    }
    if (this.pod_rejected == true && feildId == 44) {
      return "removereject";
    }
    if (feildId == 43 || this.verify_rejected == false) {
      return "removereject";
    }

    else
      return "";

  }


  open(content, feild_id, reject_status) {
    //console.log(localStorage.getItem('PAN'));
    this.feild_id = feild_id;

    this.rejectstatus = reject_status;
    var i;
    // console.log(this.modalType);
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });

    const param = {
      "ekycApplicationId": this.review_data.eKycId,
      "remark_fieldId": this.feild_id,
    };
    this.http.post(this.REQ.GET_ALLKYC_REMARKSBY_REMARKFIELDID, this.CRS.setRequestParam(param))
      .subscribe(
        (val: any) => {
          const remarkField = this.CRS.getResponse(val)
          if (remarkField == null) {
            alert("No remark Found")
          }
          else {
            let remarks: [] = remarkField;
            this.singleArray = [];
            if (feild_id == 44) {
              this.pod_comment_read = true

            }
            if (feild_id == 43) {
              this.verify_comment_read = true

            }
            this.latestRemark = remarks;
            const remarkparam = { RemarkId: this.latestRemark[0].remarkid }
            this.http.post(this.REQ.CHANGE_KYC_REMARKREADSTATUS, this.CRS.setRequestParam(remarkparam))
              .subscribe(
                (val: any) => {
                })
            remarks.forEach(element => {

              // console.log(element.remarks);
              this.remarks = element;

              // console.log(this.remarks);
              this.name = this.remarks.submittedBy;
              let x = this.name.split(" ");
              //.log(x[0]);
              this.singleArray.push({
                from: x[0],
                remarks: this.remarks.remarks,
                team: this.remarks.department_name,
                remarkid: this.remarks.remarkid
              });
              this.remarkList = this.singleArray;

              this.remarkList = this.remarkList.sort((a, b) => a.remarkid - b.remarkid);
              // this.remarkList = this.remarkList.sort((a,b) => a.remarkid-b.remarkid);
            });

          }
        },
        response => {
          if (response.error.message == 'Email/Mobile Already Exists') {
            alert(response.error.message);
            // this.display = true;

          }
          console.log("POST call in error", response.error.message);
        },
        () => {
          console.log("The POST observable is now completed.");
        }
      )
  }


  sendMsg(remarks) {
    if (remarks.length == 0) {
      this.btndisabled = true
    }
    else {
      this.btndisabled = false;
      let messageRemark = {
        "remark_field": Number(this.feild_id),
        "ekycApplicationId": this.review_data.eKycId,
        "remarks": remarks,
        "remarkBy": this.userDetail.userId,
        "IsReject": this.rejectstatus
      };
      this.http.post(this.REQ.SAVE_KYC_REMARKS, this.CRS.setRequestParam(messageRemark))
        .subscribe(
          (val: any) => {
            let remark_stage_status = {
              "remark_field": Number(this.feild_id),
              "ekycApplicationId": this.review_data.eKycId,
              "remarkBy": this.userDetail.userId,
              "IsReject": this.rejectstatus,
              "stage": 'review'
            };
            if (this.feild_id == 44) {
              if (this.pod_rejected == true) {
                let remark_stage_status = {
                  "remark_field": Number(this.feild_id),
                  "ekycApplicationId": this.review_data.eKycId,
                  "remarkBy": this.userDetail.userId,
                  "IsReject": true,
                  "stage": 'review'
                };
                localStorage.setItem('review', JSON.stringify(remark_stage_status));
              }
              else {
                localStorage.setItem('review', JSON.stringify(remark_stage_status));
                this.pod_rejected = this.rejectstatus;
              }
            }

            if (this.feild_id == 43) {
              if (this.verify_rejected == true) {
                let remark_stage_status = {
                  "remark_field": Number(this.feild_id),
                  "ekycApplicationId": this.review_data.eKycId,
                  "remarkBy": this.userDetail.userId,
                  "IsReject": true,
                  "stage": 'review'
                };
                localStorage.setItem('review', JSON.stringify(remark_stage_status));
              }
              else {
                localStorage.setItem('review', JSON.stringify(remark_stage_status));
                this.verify_rejected = this.rejectstatus;
              }
            }


            // console.log(localStorage.getItem('review'));
          },
          response => {

          },
          () => {
            console.log("The POST observable is now completed.");
          }
        )
      remarks = '';
      this.remarksSend = '';
    }
  }

  openKraForm(event, data) {

    this.modalKraPDF = true;
    this.kraUserData = data;
    this.kraPDFUrl = ''
  }

  submitKraForm() {
    this.kraForm.value.loading = true;
    this.kraPDFUrl = ''
    const param = {
      "PageNumber": this.kraForm.value.pageNumber,
      "eKycId": this.review_data.eKycId,
      "PanNumber": this.leadDetail.panNumber
    }

    this.http.post(this.REQ.GENERATE_KRASIGNED_PDF, this.CRS.setRequestParam(param))
      .subscribe(
        (val: any) => {

          this.kraPDFData = this.CRS.getResponse(val);
          this.kraPDFUrl = this.kraPDFData.PdfUrl ? this.kraPDFData.PdfUrl.split('/').pop() : '';
          this.kraForm.value.loading = false;
          this.kraForm.reset()
          if (!this.kraPDFData.ResponseStatus) {
            this.toaster.error('No data found', 'Failed');
          }

        },
        err => {
          let error = this.CRS.getErrorDetail(err.error)
          this.toaster.error(error.message);
          this.kraForm.reset()
          this.kraForm.value.loading = false;
        }
      )
  }
  //basic details

  async getBasicDetails() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_BASIC_DETAILS, { eKYCId: this.review_data.eKycId })
      if (details) {
        this.basicDetails = details;
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }

    }
    catch (error) { }

  }

  async getRegulatory() {
      try {
        const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.EKYC_REGULATORY_DETAILS, { eKYCId: this.review_data.eKycId });
        if (detail) {
          this.regulatoryDetails = detail
           this.CRMS.getRemarks()
          if (!this.cd['destroyed']) {
            this.cd.detectChanges();
          }
        }
      }
      catch { }
      finally {
      }
    }

  /**Implement for get address detail */
  async getAddress() {
    try {
      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_ADDRESS_DETAILS, { eKYCId: this.review_data.eKycId });
      if (detail) {
        this.ekyAddress = detail
        this.CRMS.getRemarks();
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }
    }
    catch { }
    finally {
    }
  }

  //guardian pan
  async getGuardianPanDetails() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_GUARDIAN_PAN, { "eKYCId": this.review_data.eKycId });
      if (details) {
        const [datePart] = (details.guardianDOB || '').split(' ');
        details.dobDisplay = datePart || '';
        this.guardianPanDetail = details;
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }
    }
    catch { }
  }

  //guardian basic details
  async getGuardianBasicDetails() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_GUARDIAN_DETAILS, { eKYCId: this.review_data.eKycId });
      if (details) {
        this.guardianBasicDetails = details;
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }
    }
    catch { }
  }

  //guardian address
  async getGuardianAddress() {
    try {
      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_GUARDIAN_ADDRESS, { eKYCId: this.review_data.eKycId });
      if (detail) {
        this.guardianAddressDetails = detail;
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }
    }
    catch { }
  }

  //brokerage
  async getBrokerageData() {
    try {
      const brokerageData = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EXIST_BROKERAGE, { "eKycId": this.review_data.eKycId })
      if (brokerageData && brokerageData.isPremium) {
        this.stock_delivery = brokerageData.stockDeliver;
        this.stock_delivery_slot = brokerageData.stockDeliverSlot;
        this.stock_intraday = brokerageData.stockIntraday;
        this.stock_intraday_slot = brokerageData.stockIntradaySlot;
        this.brokerage_future = brokerageData.der_futures;
        this.brokerage_future_slot = brokerageData.derfuturesSlot;
        this.brokerage_option = brokerageData.der_options;
        this.brokerage_option_slot = brokerageData.deroptionsSlot;
        this.currency_future = brokerageData.cur_future;
        this.currency_future_slot = brokerageData.curFutureSlot;
        this.currency_option = brokerageData.cur_options;
        this.currency_option_slot = brokerageData.curOptionsSlot;
        this.commodities_future = brokerageData.com_futures;
        this.commodities_future_slot = brokerageData.comfuturesSlot;
        this.commodities_option = brokerageData.com_options;
        this.commodities_option_slot = brokerageData.comoptionsSlot;

        this.brokerage_image = brokerageData.documents ? brokerageData.documents.documentBaseUrl + brokerageData.documents.documentUrl : '';
        this.description = brokerageData.documents ? brokerageData.documents.additionalDescription : '';
        this.description = brokerageData.turnOver;
      } else {
        let params = { "companyId": this.leadDetail.assignedTo, SourceId: environment.sourceId }
        this.http.post(environment.newKYCAPI + this.REQ.GET_BROKERAGE_BY_COMPANYID, params).subscribe(
          (val: any) => {

            const brokerageList = this.CRS.getAPIResponse(val)
            if ((brokerageData && !brokerageData.isPremium) || (!brokerageData && (this.review_data.companyId == 2))) {
              this.brokerageArray = brokerageList[0].brokerageTypeMasters[1].brokerageSubTypeMasters;
              this.stock = this.brokerageArray[0].brokerageSubTypeCategoryMasters;
              this.stock_delivery = this.stock[0].brokerage;
              this.stock_delivery_slot = this.stock[0].brokerageSlot;
              this.stock_intraday = this.stock[1].brokerage;
              this.stock_intraday_slot = this.stock[1].brokerageSlot;
              this.derivatives = this.brokerageArray[1].brokerageSubTypeCategoryMasters;
              this.brokerage_future = this.derivatives[0].brokerage;
              this.brokerage_future_slot = this.derivatives[0].brokerageSlot;
              this.brokerage_option = this.derivatives[1].brokerage;
              this.brokerage_option_slot = this.derivatives[1].brokerageSlot;
              this.currency = this.brokerageArray[2].brokerageSubTypeCategoryMasters;
              this.currency_future = this.currency[0].brokerage;
              this.currency_future_slot = this.currency[0].brokerageSlot;
              this.currency_option = this.currency[1].brokerage;
              this.currency_option_slot = this.currency[1].brokerageSlot;
              this.commodities = this.brokerageArray[3].brokerageSubTypeCategoryMasters;
              this.commodities_future = this.commodities[0].brokerage;
              this.commodities_future_slot = this.commodities[0].brokerageSlot;
              this.commodities_option = this.commodities[1].brokerage;
              this.commodities_option_slot = this.commodities[1].brokerageSlot;
            }
            else {
              this.brokerageArray = brokerageList[0].brokerageTypeMasters[0].brokerageSubTypeMasters;
              this.stock = this.brokerageArray[0].brokerageSubTypeCategoryMasters;
              this.stock_delivery = this.stock[0].brokerage;
              this.stock_delivery_slot = this.stock[0].brokerageSlot;
              this.stock_intraday = this.stock[1].brokerage;
              this.stock_intraday_slot = this.stock[1].brokerageSlot;
              this.derivatives = this.brokerageArray[1].brokerageSubTypeCategoryMasters;
              this.brokerage_future = this.derivatives[0].brokerage;
              this.brokerage_future_slot = this.derivatives[0].brokerageSlot;
              this.brokerage_option = this.derivatives[1].brokerage;
              this.brokerage_option_slot = this.derivatives[1].brokerageSlot;
              this.currency = this.brokerageArray[2].brokerageSubTypeCategoryMasters;
              this.currency_future = this.currency[0].brokerage;
              this.currency_future_slot = this.currency[0].brokerageSlot;
              this.currency_option = this.currency[1].brokerage;
              this.currency_option_slot = this.currency[1].brokerageSlot;
              this.commodities = this.brokerageArray[3].brokerageSubTypeCategoryMasters;
              this.commodities_future = this.commodities[0].brokerage;
              this.commodities_future_slot = this.commodities[0].brokerageSlot;
              this.commodities_option = this.commodities[1].brokerage;
              this.commodities_option_slot = this.commodities[1].brokerageSlot;
            }
            if (!this.cd['destroyed']) {
              this.cd.detectChanges();
            }
          },
          (error) => {

          }
        );
      }
      if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
    }
    catch { }

  }



}

const data = [
  {
    srcUrl: 'https://preview.ibb.co/jrsA6R/img12.jpg',
    previewUrl: 'https://preview.ibb.co/jrsA6R/img12.jpg'
  },
  {
    srcUrl: 'https://preview.ibb.co/kPE1D6/clouds.jpg',
    previewUrl: 'https://preview.ibb.co/kPE1D6/clouds.jpg'
  },
  {
    srcUrl: 'https://preview.ibb.co/mwsA6R/img7.jpg',
    previewUrl: 'https://preview.ibb.co/mwsA6R/img7.jpg'
  },
  {
    srcUrl: 'https://preview.ibb.co/kZGsLm/img8.jpg',
    previewUrl: 'https://preview.ibb.co/kZGsLm/img8.jpg'
  }
];
