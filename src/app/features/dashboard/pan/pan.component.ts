import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { ShowFormService } from '../show-form.service';
import * as $ from 'jquery';
import 'jquery-ui';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-pan',
    templateUrl: './pan.component.html',
    styleUrls: ['./pan.component.scss', './../dashboard_form.css', '../../../../styles/remarks_custom.css'],
    standalone: false
})
export class PanComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  user;
  user_details;
  appDetails: any = [];
  feild_id;
  pan_image;
  rejected: Number = 0;
  btndisabled: boolean = false;
  commonInfo: any = [];
  adrsBackPDF: boolean;
  customerDOB: any = [];
  fieldIds: number[] = [11, 6];
  panImagePrev: any;
  userIdentity: any = [];
  loader: boolean = false;
  constructor(
    private http: HttpClient,
    private show: ShowFormService,
    private globalArray: GlobalStageArrayService, private marked: MarkedService,
    public Helper: HelperService,
    private cd: ChangeDetectorRef,
    public CRMS:CommonRemarkService,
    public CRS: CommonRequestService, private REQ : RequestEnumService
  ) {
    this.CRS.downloadedFile.subscribe((res:any) => {
      this.panImagePrev = res;
      this.newdisplay = true;
      if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
    })
    this.user_details = this.CRS.decryptService('userDetail', true);
  }
  doc;
  rejectstatus: boolean;
  latest_messageId = '';
  IsBtnStageChecked: boolean = false;

  ngOnInit() {
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(1);
    this.commonInfo = this.CRS.decryptService('commonInfo', true);
    this.getLeadDetail()

  }
  //Implement for get user pan details
  async getLeadDetail() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_USER_IDENTITY, { "eKYCId": this.commonInfo.eKycId })
      if (details) {
        this.userIdentity = details;
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
        let y = this.userIdentity.dob.split("T");
        let x = y[0].split("-");
        this.customerDOB = x
        if (!this.userIdentity.isKRA) {
          this.getDoc();
        }
        this.CRMS.getRemarks();
        if (!this.cd['destroyed']) {
          this.cd.detectChanges();
        }
      }
    }
    catch { }
  }

    getDoc() {
      this.http.post(environment.newKYCAPI + this.REQ.GET_DOCUMENTS_BY_ID, this.CRS.setRequestParam({
        ekycId: this.commonInfo.eKycId
      })).subscribe((res: any) => {
        this.doc = this.CRS.getAPIResponse(res).documents;
        this.doc.forEach(element => {
          if (element.documentType == "Pan") {
            this.pan_image = element.documentUrl;
             this.adrsBackPDF = element.extension == 'pdf' ? true : false
              this.cd.detectChanges();
          }
        });
      })
    }

  getSidebarClass(fieldId){
    return this.CRMS.getSidebarClass(fieldId);
  }

  onNavigate() {
    $('#modal').show();
  }

  newdisplay: boolean = false;

  showDialog() {
    this.newdisplay = true;
  }
  close() {
    $('#modal').hide();
  }

  //implement for show remark list
  openRemark( feild_id, reject_status, fieldName) {
    this.remarkModal.open({
      fieldId: feild_id,
      isReject: reject_status,
      fieldName: fieldName,
      rejectedStage: "panRejected",
      stageId: 2,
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
          //SET IsChecked True When Click Checked  
          this.rejected==0 ? this.marked.changeMessage("panChecked") : this.marked.changeMessage("panRejected");
          this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
          this.loader = false
          this.show.changeMessage("Basic Details");
          this.rejected = 0;
          
        },
        error => {
          this.loader = false
          console.log(error)
        }
      )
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
