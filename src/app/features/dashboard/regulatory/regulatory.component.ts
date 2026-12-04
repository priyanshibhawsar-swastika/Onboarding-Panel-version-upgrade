import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ShowFormService } from '../show-form.service';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-regulatory',
    templateUrl: './regulatory.component.html',
    styleUrls: ['./regulatory.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class RegulatoryComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  basic: any = [];
  user = '';
  disable: boolean = false;
  y: string[];
  userType;
  x: string[];
  display: boolean = false;
  rejectstatus: boolean;
  newArray = [];
  user_details;
  userName;
  user_data;
  remarks;
  feild_id;
  rejected: Number;
  name = '';
  IsBtnStageChecked: boolean = false;
  commonInfo: any;
  leadDetail: any = [];
  //StageArray: any = [];
  fieldIds: number[] = [22, 23, 24];
  loader: boolean;

  constructor(private mark:MarkedService, 
    private REQ:RequestEnumService,
     public cd: ChangeDetectorRef,
     public CRMS:CommonRemarkService,private CRS : CommonRequestService,
     private show: ShowFormService, private globalArray:GlobalStageArrayService,public Helper:HelperService) {
    this.user_details =  this.CRS.decryptService('userDetail', true);
    this.user_data =  this.CRS.decryptService('userDetail', true);
    this.userName = localStorage.getItem("userName");
  }

  ngOnInit() {
    this.commonInfo = this.CRS.decryptService('commonInfo', true);
    this.getRegulatory();
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(5);
    this.leadDetail = this.CRS.decryptService('leadDetail', true);

    this.user = localStorage.getItem("userDept");
    
  }

    async getRegulatory() {
      try {
        const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.EKYC_REGULATORY_DETAILS, { eKYCId: this.commonInfo.eKycId });
        if (detail) {
          this.basic = detail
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


  moveToSegment() {
    this.show.changeMessage("Segments");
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
    this.CRMS.checkStage(this.basic.ekycApplicationId,stage,this.user_details.userId,this.rejected).then(
        (val: any) => {
          this.CRMS.updateCommonInfo(parseInt(stage))
          this.globalArray.setStageArrayHighlight(stage + 1);
          this.globalArray.setStageArrayHide(stage, true);
          this.globalArray.setStageArrayEnabled(stage + 1, true);
            //implement for update stage array
          this.rejected==0 ? this.mark.changeMessage("regulatoryChecked") : this.mark.changeMessage("regulatoryRejected")
          this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
          this.loader = false
          if(this.leadDetail.isReKra){
          this.show.changeMessage("Document Upload");
         }
         else{
          this.show.changeMessage("Segments");
          
         }
         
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
