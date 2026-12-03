import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { FormControl, FormGroup, FormBuilder } from '@angular/forms';
import { ShowFormService } from '../show-form.service';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';
MarkedService
@Component({
    selector: 'app-address',
    templateUrl: './address.component.html',
    styleUrls: ['./address.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class AddressComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  pandata = [];
  address: FormGroup;
  address_Details: any = [];
  user = '';
  remark: FormGroup;
  y: string[];
  rejected: Number = 0;
  userType;
  x: string[];
  display: boolean = false;
  user_details;
  userName;
  name = '';
  IsBtnStageChecked: boolean = false;
  address_image;
  address_verify:boolean =false;
  adrsFrontImage: any;
  adrsBackImage: any;
  adrsFrontPDF: boolean;
  adrsBackPDF: boolean;
  digiAadhar: string;
  commonInfo: any;
  leadDetail: any = [];
  doc;
  aadhar_front_image;
  aadhar_back_image;
  fieldIds: number[] = [13, 19];
  addressDetails: any = [];
  loader: boolean;
  constructor(private mark: MarkedService, private http: HttpClient, private _fb: FormBuilder, private show: ShowFormService, private modalService: NgbModal, public CRS: CommonRequestService,public cd: ChangeDetectorRef, private REQ : RequestEnumService,
    private globalArray: GlobalStageArrayService,
    private Authentication : AuthenticationService,public Helper:HelperService,public CRMS:CommonRemarkService) {
      this.CRS.downloadedFile.subscribe((res:any) => {
        this.address_image = res;
        this.address_verify = true;
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      })
    this.leadDetail = this.CRS.decryptService('leadDetail', true);
    this.user_details = this.CRS.decryptService('userDetail', true);
    this.userName = localStorage.getItem("userName");


  }
 
  ngOnInit() {
    this.commonInfo = this.CRS.decryptService('commonInfo', true);  
    this.getAddress()
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(4);
    this.user = localStorage.getItem("userType");
    this.userType = localStorage.getItem("userDept");
  }

    /**Implement for get address detail */
  async getAddress() {
    try {
      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_ADDRESS_DETAILS, { eKYCId: this.commonInfo.eKycId });
      if (detail) {
        this.addressDetails = detail
        this.getDoc()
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


  getDoc() {

    this.http.post(environment.newKYCAPI + this.REQ.GET_DOCUMENTS_BY_ID, this.CRS.setRequestParam({
      ekycId: this.commonInfo.eKycId
    })).subscribe((res: any) => {
      this.doc = (this.CRS.getAPIResponse(res) || {}).documents || [];
      this.doc.forEach(element => {
        if (element.documentType == "Aadhar_Front" || element.documentType == "Address_Front") {
          this.adrsFrontImage = element.documentUrl;
           this.adrsFrontPDF = element.extension == 'pdf' ? true : false
        }
        if (element.documentType == "Aadhar_Back" || element.documentType == "Address_Back") {
          this.adrsBackImage = element.documentUrl;
           this.adrsBackPDF = element.extension == 'pdf' ? true : false
        }
         if (element.documentType == "Aadhar") {
            this.digiAadhar = element.documentUrl;
        }
      });
       if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
    })
  }


  onNavigate(image) {
    this.address_image=image;
    this.address_verify = true;

  }

    /**implement for show remark list*/
  openRemark( feild_id, reject_status, fieldName) {
    this.remarkModal.open({
      fieldId: feild_id,
      isReject: reject_status,
      fieldName: fieldName
    });
  }

  /**Implement for check stage */
  checked(stage) {
    this.loader = true
    this.CRMS.checkStage(this.commonInfo.eKycId,stage,this.user_details.userId,this.rejected).then(
        (val: any) => {
          this.CRMS.updateCommonInfo(parseInt(stage))
          this.globalArray.setStageArrayHighlight(this.leadDetail.AccountType==='MINOR' ? 14 : stage + 1);
          //implement for update stage array
          this.globalArray.setStageArrayHide(stage, true);
          this.globalArray.setStageArrayEnabled(this.leadDetail.AccountType==='MINOR' ? 14 : stage + 1, true);
          this.rejected == 0 ?  this.mark.changeMessage("addressChecked") : this.mark.changeMessage("addressRejected")
          this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
          this.show.changeMessage(this.leadDetail.AccountType==='MINOR' ? 'Guardian PAN' : "Regulatory Info");
          this.loader = false
        },
        error => {
          this.loader = false
          console.log(error)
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
}
