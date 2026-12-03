import { ChangeDetectorRef, Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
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
    selector: 'app-segments',
    templateUrl: './segments.component.html',
    styleUrls: ['./segments.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class SegmentsComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  private remarkSub: Subscription | undefined;
  user;
  appDetails;
  stock:any = '';
  equity:any = '';
  commodities:any = '';
  feild_id;
  plan_rejected: boolean = false;
  isRejected: boolean = false;
  rejected: Number;
  rejectstatus: boolean;
  IsBtnStageChecked: boolean = false;
  plan_selected;
  fieldIds: number[] = [20];
  segmentData: any = [];
  loader: boolean;

  constructor(private mark: MarkedService, public cd: ChangeDetectorRef,
     private show: ShowFormService, private REQ:RequestEnumService,
   private CRS:CommonRequestService,
    private globalArray: GlobalStageArrayService,public Helper:HelperService, public CRMS:CommonRemarkService) {
    this.user = this.CRS.decryptService('userDetail', true);

  }

  ngOnInit() {
    this.appDetails = this.CRS.decryptService('commonInfo', true);
    this.getSegment();
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(6);
    this.remarkSub = this.CRMS.remarkData$.subscribe((data) => {
      if (data) {
        this.appDetails = data;
        if (!this.cd['destroyed']) { this.cd.detectChanges(); }
      }
    });
  }

  ngOnDestroy() {
    if (this.remarkSub) { this.remarkSub.unsubscribe(); }
  }


    //Implement for get segment Details
  async getSegment() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_SEGMENT_DETAILS, { eKYCId: this.appDetails.eKycId });
      if (details) {
        this.segmentData = details;
        if (this.segmentData) {
          let customerSegment = this.segmentData.customersegment
          for (let i = 0; i < customerSegment.length; i++) {
            if (customerSegment[i].segmentName == "Standard" || customerSegment[i].segmentName == "Pro" ||customerSegment[i].segmentName == "Ultimate") {
              this.plan_selected = customerSegment[i].segmentName;
            }

            if (customerSegment[i].segmentName == "Commodity Derivatives") {
               this.commodities = "Commodity Derivatives";
            }
            if (customerSegment[i].segmentName == "Stocks And Mutual Funds" || customerSegment[i].segmentName == "Stocks And Mutual Funds/SLBM") {
                this.stock = "Stocks And Mutual Funds/SLBM";
            }
            if (customerSegment[i].segmentName == "Equity And Currency Derivatives") {
               this.equity = "Equity And Currency Derivatives";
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
    /**implement for show remark list*/
    openRemark(feild_id, reject_status, fieldName) {
      this.remarkModal.open({
        fieldId: feild_id,
        isReject: reject_status,
        fieldName: fieldName 
      });
    }

   /**Implement for check stage */
   checked(stage) {
    this.loader = true
    this.CRMS.checkStage(this.appDetails.eKycId,stage,this.user.userId,this.rejected).then(
      (val: any) => {
        this.CRMS.updateCommonInfo(parseInt(stage))
        this.globalArray.setStageArrayHighlight(stage + 1);
        this.globalArray.setStageArrayHide(stage, true);
        this.globalArray.setStageArrayEnabled(stage + 1, true);
        this.rejected==0 ? this.mark.changeMessage("regulatoryChecked") : this.mark.changeMessage("regulatoryRejected");
        this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
        this.show.changeMessage("Document Upload");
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
