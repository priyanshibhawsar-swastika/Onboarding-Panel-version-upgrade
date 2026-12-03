import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ShowFormService } from '../show-form.service';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-additional-detail',
    templateUrl: './additional-detail.component.html',
    styleUrls: ['./additional-detail.component.scss'],
    standalone: false
})
export class AdditionalDetailComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  private remarkSub: Subscription | undefined;
  isActive :number =0 ;
  nomineeDetail: any = [];
  feild_id: any;
  rejected: number;
  leadDetail: any = [];
  fieldIds: number[] = [46];
  layoutId;
  applicationId;
  additionalDetail: any = [];
  userDetail;
  IsBtnStageChecked: boolean = false;
  loader: boolean;
  
  constructor(private show: ShowFormService,
    private globalArray: GlobalStageArrayService, private CRS: CommonRequestService, private REQ: RequestEnumService,
    public Helper: HelperService, public CRMS: CommonRemarkService) {
  }
  
  ngOnInit() {
    this.applicationId = this.CRS.decryptService('commonInfo', true);
    this.userDetail = this.CRS.decryptService('userDetail', true);
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(9);
    this.fetchAdditionalDetail();
    this.leadDetail = this.CRS.decryptService('leadDetail', true);
    this.remarkSub = this.CRMS.remarkData$.subscribe((data) => {
      if (data) {
        this.applicationId = data;
        if (!this.CRS) { }
      }
    });
  }

  ngOnDestroy() {
    if (this.remarkSub) { this.remarkSub.unsubscribe(); }
  }
  openContent(openLayout) {
    this.layoutId = openLayout;
  }

  // fetch additional details
  async fetchAdditionalDetail(){
    try{
      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_ADDITIONAL_DETAILS, { eKYCId: this.applicationId.eKycId});
      if (detail) {
        this.additionalDetail = detail;
        if(this.additionalDetail.isNominee === 'Yes'){
          await this.getNomineeDetails();
        }
      }
    }catch{}
    finally{}
  }

  async getNomineeDetails(){
    try{
      const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_NOMINEE_DETAILS_NEW, {ekycId:this.applicationId.eKycId});
      if (detail) {
          this.nomineeDetail = detail ? detail.nomineeDetails : []; 
      }
    }catch{}
    finally{}
  }


  /**Implement for check stage */
  checked(stage) {
    this.loader = true
    this.CRMS.checkStage(this.applicationId.eKycId, stage, this.userDetail.userId, this.rejected)
      .then(
        (val: any) => {
          this.CRMS.updateCommonInfo(parseInt(stage))
          //SET IsChecked True When Click Checked
          this.globalArray.setStageArrayHighlight(stage + 1);
          //implement for update stage array
          this.globalArray.setStageArrayHide(stage, true);
          this.globalArray.setStageArrayEnabled(stage + 1, true);
          this.show.changeMessage("Review");
          this.loader = false
        },
        error => {
          this.loader = false
          console.log(error)
        }
      )
  }
  //for check nominee tab
  OnnomineeClick(statusid) {
    this.isActive = statusid;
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

  /**Implement for show remark */
  openRemark(content, feild_id, reject_status, fieldName) {
    this.remarkModal.open({
      content: content,
      fieldId: feild_id,
      isReject: reject_status,
      fieldName: fieldName 
    });
  }

}
