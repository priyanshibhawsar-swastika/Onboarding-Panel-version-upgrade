import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { ShowFormService } from '../show-form.service';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { ScrollToService } from 'src/app/shared/modules/scroll-to/scroll-to.module';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';
@Component({
    selector: 'app-upload-doc',
    templateUrl: './upload-doc.component.html',
    styleUrls: ['./upload-doc.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class UploadDocComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  customerDetails: any = [];
  rejected: Number;
  city;
  uploadDocs: boolean;
  cheque_extention: any;
  itr_extention: any;
  videoUrl: any;
  PhotoVerification: string;
  pennyDropRejected: any;
  digiAadhar: string;
  incomeDoc: string;
  incomeDocExtention: any;
  bankDetails: any = [];
  ipvResponse: any = [];
  ImgPreviewModel: boolean;
  imgPreviewURI: any;
  isSegments: boolean;
  isPancard: boolean= false;
  segmentDetails: any;
  segment2: boolean = false;
  segment1: boolean = false;
  segment3: boolean = false;
  disableSegment: boolean = false;
  leadDetail: any = [];
  kradoc: string;
  customerBankDetails: any = [];
  loader: boolean;
  guardianPhoto: any;
  additionalDetails: any;
  custodyDOc: any;
  constructor(private mark: MarkedService,
    private http: HttpClient,
    private show: ShowFormService,
    private globalArray: GlobalStageArrayService,
    private REQ : RequestEnumService, public CRS:CommonRequestService,public cd: ChangeDetectorRef,
    private scrollService: ScrollToService,public Helper:HelperService,public CRMS:CommonRemarkService) {
      this.CRS.downloadedFile.subscribe((res:any) => {
        this.image = res;
        this.uploadDocs = true;
        if (!this.cd['destroyed']) {
            this.cd.detectChanges();
          }
      })
  }
  user;
  user_details;
  fieldIds: number[] = [21, 29, 30, 31, 32, 33, 39];

  ngOnInit() {
    this.customerDetails = this.CRS.decryptService('commonInfo', true); 
    this.user_details = this.CRS.decryptService('userDetail', true); 
    this.user = localStorage.getItem("userDept");
    this.getImage();
    this.getBankDetails();
    this.getIpvStatus();
    this.CRMS.getRemarks();
    this.leadDetail = this.CRS.decryptService('leadDetail', true);
  }

  url1;
  url2;
  aadhar_front: any;
  aadhar_back: string;
  Pan: string;
  photo: string;
  Bank_Statement: String;
  Cancelled_Cheque: String;
  ITR: String;
  Salary_Slip: String;
  Signature: String;
  layoutId;
  docs;
  aadhar_type_front;
  aadhar_type_back;
  pan_extension;
  addincomePFD:boolean=false;
  scroll(element) {
    this.scrollService.scrollTo(element);
    
    // el.scrollIntoView();
  }

    getImage() {
    this.http.post(environment.newKYCAPI + this.REQ.GET_DOCUMENTS_BY_ID, this.CRS.setRequestParam({
      ekycId: this.customerDetails.eKycId
    })).subscribe((res: any) => {
      this.docs = this.CRS.getAPIResponse(res).documents;
        if (this.docs) {
          for (var i = 0; i < this.docs.length; i++) {
            if (this.docs[i].documentType == 'Aadhar_Front') {
              this.aadhar_front = this.docs[i].documentUrl;
              this.aadhar_type_front = this.docs[i].extension;
            }
            if (this.docs[i].documentType == 'Aadhar_Back') {
              this.aadhar_back = this.docs[i].documentUrl;
              this.aadhar_type_back = this.docs[i].extension;
            }
            if (this.docs[i].documentType == 'Aadhar') {
              this.digiAadhar = this.docs[i].documentUrl;
              this.aadhar_type_front = this.docs[i].extension;
            }
            if (this.docs[i].documentType == 'Pan') {
              this.Pan = this.docs[i].documentUrl 
              this.pan_extension = this.docs[i].extension;
              this.isPancard=true;
            }
            if (this.docs[i].documentType == 'Bank_Statement') {
              this.Bank_Statement = this.docs[i].documentUrl;
              if (this.Bank_Statement !== null) {
                if (this.Bank_Statement.includes(".pdf") || this.Bank_Statement.includes(".PDF")) {
                  this.addincomePFD = true
                } else {
                  this.addincomePFD = false
                }
              }

            }
            if (this.docs[i].documentType == 'Cancelled_Cheque') {
              this.Cancelled_Cheque = this.docs[i].documentUrl;
              this.cheque_extention = this.docs[i].extension;
            }
            if (this.docs[i].documentType == 'ITR') {
              this.ITR = this.docs[i].documentUrl;
              this.itr_extention = this.docs[i].extension;
            }
            if (this.docs[i].documentType == 'Salary_Slip') {
              this.Salary_Slip = this.docs[i].documentUrl;
            }
    
            if (this.docs[i].documentType == 'Income') {
              this.incomeDoc = this.docs[i].documentUrl;
              this.incomeDocExtention = this.docs[i].extension;
            }
    
            if (this.docs[i].documentType == 'Photo') {
              this.photo = this.docs[i].documentUrl;
            }
    
            if (this.docs[i].documentType == 'PhotoVerification') {
              this.PhotoVerification = this.docs[i].documentUrl;
            }
            if (this.docs[i].documentType == 'Signature') {
              this.Signature = this.docs[i].documentUrl;
            }
            if (this.docs[i].documentType == 'VerificationVideo') {
              
              this.videoUrl = this.docs[i].documentUrl;
   
            }
            if(this.docs[i].documentType =='Guardian_Photo'){
              this.guardianPhoto = this.docs[i].documentUrl
            }
            if(this.docs[i].documentType =='Guardian_Photo'){
              this.guardianPhoto = this.docs[i].documentUrl
            }
            if (this.docs[i].documentType == "Guardian_Additional") {
              this.additionalDetails =  this.docs[i];
            }
             if (this.docs[i].documentType == "Guardian_Custody_Letter") {
              this.custodyDOc =  this.docs[i];
            }

          }
          this.kradoc = `${this.customerDetails.eKycId}_KRADocument.pdf`

          if (!this.cd['destroyed']) {
            this.cd.detectChanges();
          }

        }
    })
  }


  showIMGModel(imgURL){
    this.ImgPreviewModel = true;
    this.imgPreviewURI = imgURL
  }
  

  async getBankDetails() {
      try {
          this.customerBankDetails = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_BANK_DETAILS, { eKYCId: this.customerDetails.eKycId })
          if(this.customerBankDetails){
              this.city = this.customerBankDetails.bankCity + "," + this.customerBankDetails.bankState;
              this.segmentDetail();
          }
      }
      catch (error) { }
  }


  image;
  openPdf(url) {
    window.open(url, '_blank');
  }



  async getIpvStatus() {
    try{
    const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_VIDEOURL_IPV, {ekycId:this.customerDetails.eKycId});
        if(detail){
          this.ipvResponse = detail.dBeKycDoc

      }
    }
    catch{}
  }

  openContent(openLayout) {
    this.layoutId = openLayout;
  }



  async checked(stage) {
    this.loader = true
    const param = {
      "eKYCId": this.customerDetails.eKycId,
      "stageId": stage,
      "isRejected": this.rejected,
      "isAllSegment" : this.isSegments
    };
    try{
    const detail  = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.CHECK_STAGE_FORKYCUSER,param)
      if(detail){
          this.CRMS.updateCommonInfo(parseInt(stage))
          this.globalArray.setStageArrayHighlight(stage + 1);
          this.globalArray.setStageArrayHide(stage, true);
          this.globalArray.setStageArrayEnabled(stage + 1, true);

          this.rejected == 0 ? this.mark.changeMessage("uploadChecked") : this.mark.changeMessage("uploadRejected")
          this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
          this.loader = false
          if(this.leadDetail.IsReKra){
            this.show.changeMessage("Additional Details");
          }
          else{
            this.show.changeMessage("Brokerage");
          }
      }
    }
    finally{ this.loader = false
          }
  }
  
   /**implement for show remark list*/
   openRemark(content, feild_id, reject_status, fieldName) {
    this.remarkModal.open({
      content: content,
      fieldId: feild_id,
      isReject: reject_status,
      fieldName: fieldName 
    });
  }

  rejectPennyDrop() {
    let param = {
      "remark_field": 45,
      "ekycApplicationId": this.customerDetails.eKycId,
      "remarks": 'Penny Drop name mismatch',
      "remarkBy": this.user_details.userId,
      "IsReject": true,
      // "IsPennyDropRejection":1
    };
    
    this.http.post(this.REQ.SAVE_KYC_REMARKS, this.CRS.setRequestParam(param)).subscribe(
      (val: any) => {
        this.CRMS.getRemarks();
      }
    )
  }

  getSidebarClass(fieldId){
    return this.CRMS.getSidebarClass(fieldId);
  }

  getSidebarClassRejected(fieldId) {
    const isRejected = this.CRMS.getSidebarClassRejected(fieldId);
    if (isRejected === 'closeTrue') {
      this.rejected = 1;
    } else {
      // Check if all fields are false
      const allFieldsRejected = this.fieldIds.every(id => 
        this.CRMS.getSidebarClassRejected(id) !== 'closeTrue'
      );
      this.rejected = allFieldsRejected ? 0 : 1;
    }
    return isRejected;
  }

  getSidebarAccepted(fieldId) {
    return  this.CRMS.getSidebarAccepted(fieldId)
  }


    async segmentDetail() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_SEGMENT_DETAILS, { eKYCId: this.customerDetails.eKycId });
      if (details) {
        this.segmentDetails = details.customersegment;
        if (this.segmentDetails) {
           const names: string[] = this.segmentDetails.map((s: any) => s.segmentName);
        this.segment1 = names.some(n => n === 'Stocks And Mutual Funds' || n === 'Stocks And Mutual Funds/SLBM');
        this.segment2 = names.includes('Commodity Derivatives');
        this.segment3 = names.includes('Equity And Currency Derivatives');
        if (!this.segment1 && (this.segment2 !== this.segment3)) {
          this.isSegments = true;
          this.disableSegment = true;
        }
        } 
      }

    }
    catch { }

  }

  

}
