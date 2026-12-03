import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ShowFormService } from '../show-form.service';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-guardian-details',
    templateUrl: './guardian-details.component.html',
    styleUrls: ['./guardian-details.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class GuardianDetailsComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  userType;
  user_details;
  rejected: Number;
  IsBtnStageChecked: boolean = false;
  commonInfo: any;
  fieldIds: number[] = [1, 4, 5, 9, 10];
  guardianBasicDetails: any = [];
  loader: boolean;
  constructor(
    private show: ShowFormService,
    private globalArray: GlobalStageArrayService,
    private mark: MarkedService,
    public cd: ChangeDetectorRef,
    public CRMS:CommonRemarkService,
    private CRS: CommonRequestService, private REQ : RequestEnumService
  ) {
    this.user_details = this.CRS.decryptService('userDetail', true);
    this.commonInfo = this.CRS.decryptService('commonInfo', true);
  }

  ngOnInit() {
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(15);
    this.userType = localStorage.getItem("userDept");
    this.getGuardianBasicDetails()
  }

   async getGuardianBasicDetails(){
    try{
       const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_GUARDIAN_DETAILS, {eKYCId:this.commonInfo.eKycId})
       if(details){
         this.guardianBasicDetails = details;
          this.CRMS.getRemarks();
          if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }

       }
    }
  catch (error) {}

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
    this.CRMS.checkStage(this.commonInfo.eKycId,stage,this.user_details.userId,this.rejected).then(
      (val: any) => {
        this.CRMS.updateCommonInfo(parseInt(stage))
        this.globalArray.setStageArrayHighlight(stage + 1);
        this.globalArray.setStageArrayHide(stage, true);
        this.globalArray.setStageArrayEnabled(stage + 1, true);
          //implement for update stage array
        this.rejected == 0 ? this.mark.changeMessage("guardianDetailsChecked") : this.mark.changeMessage("guardianDetailsRejected");
        this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
        this.show.changeMessage("Guardian Address");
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
