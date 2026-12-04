import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { FormControl, FormGroup, FormBuilder } from '@angular/forms';
import { ShowFormService } from '../show-form.service';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CustomService } from 'src/app/shared/services/custom.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-basic-details',
    templateUrl: './basic-details.component.html',
    styleUrls: ['./basic-details.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class BasicDetailsComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  pandata = [];
  basic_details: FormGroup;
  basic: any = [];
  user = '';
  userType;
  status123: string;
  gender: string;
  modalType: string;
  singleArray = [];
  closeResult: string;
  y: string[];
  remark_data: string;
  x: string[];
  display: boolean = false;
  newArray = [];
  user_details;
  user_data;
  remarksSend = '';
  remarks;
  latestRemark;
  name = '';
  rejectstatus: boolean;
  remarks_update = [];
  appDetails: any = [];
  remarkList = [];
  remarkBySignalR;
  updatedRemark = [];
  feild_id;
  name_remark;
  father_remark;
  mother_remark;
  maritial_remark;
  gender_remark;
  isRejected: boolean = false;
  rejected: Number;
  doc;
  pan_front;
  aadhar;
  IsBtnStageChecked: boolean = false;
  //StageArray: any = [];
  pan: boolean = false;
  aadhar_image: boolean = false;
  commonInfo: any;
  addressData: any=[];
  changeStages: boolean = false;
  ekyAddress: any;
  addressStatus: string;
  fieldIds: number[] = [1, 4, 5, 9, 10];
  customerBasicDetails: any = [];
  loader: boolean;
  constructor(
    private modalService: NgbModal,
    private http: HttpClient,
    private show: ShowFormService,
    private globalArray: GlobalStageArrayService,
    private mark: MarkedService,
    public Helper: HelperService,
    private customeService : CustomService,public cd: ChangeDetectorRef,
    public CRMS:CommonRemarkService,
    private CRS: CommonRequestService, private REQ : RequestEnumService
  ) {
    this.user_details = this.CRS.decryptService('userDetail', true);
    this.commonInfo = this.CRS.decryptService('commonInfo', true);
    this.customeService.EkycAddress.subscribe((val) => {
      this.addressData = this.CRS.getResponse(val)
      if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
      if(!this.addressData.IsCityDiifFromBO && !this.addressData.IsPinCodeDiifFromBO && !this.addressData.IsStateDiffFromBO){
        this.changeStages=true;
      }
      else{
        this.changeStages=false;
      }
    })
  }

  ngOnInit() {
    this.ekyAddress = this.CRS.decryptService('ekyAddress', true);
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(3);   

    this.userType = localStorage.getItem("userDept");
    this.getBasicDetails()


  }

   async getBasicDetails(){
    try{
       const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_BASIC_DETAILS, {eKYCId:this.commonInfo.eKycId})
       if(details){
         this.customerBasicDetails = details;
          this.CRS.encryptService('basicDetails',details)
          this.CRMS.getRemarks();
          if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
        
       }
    }
  catch (error) {}

  }



  
  onNavigate1() {

    this.pan = true        // $('#modal1').draggable();
  }
  onNavigate2() {
    this.aadhar_image = true;        // $('#modal2').draggable();
  }

  //implement for show remark list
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
    this.CRMS.checkStage(this.basic.ekycApplicationId,stage,this.user_details.userId,this.rejected).then(
      (val: any) => {
        this.CRMS.updateCommonInfo(parseInt(stage))
        this.globalArray.setStageArrayHighlight(stage + 1);
        this.globalArray.setStageArrayHide(stage, true);
        this.globalArray.setStageArrayEnabled(stage + 1, true);
          //implement for update stage array
        this.rejected == 0 ? this.mark.changeMessage("basicChecked") : this.mark.changeMessage("basicRejected");
        this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
        this.show.changeMessage("Address");
         this.loader = false
        },
        error =>{
           this.loader = false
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
