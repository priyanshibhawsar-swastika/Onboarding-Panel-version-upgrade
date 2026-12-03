import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { ShowFormService } from '../show-form.service';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-guardian-pan',
    templateUrl: './guardian-pan.component.html',
    styleUrls: ['./guardian-pan.component.scss', './../dashboard_form.css', '../../../../styles/remarks_custom.css'],
    standalone: false
})
export class GuardianPanComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  pan_image;
  rejected: Number = 0;
  commonInfo: any = [];
  adrsBackPDF: boolean;
  customerDOB: any = [];
  fieldIds: number[] = [11, 6];
  panImagePrev: any;
  guardianPanDetail: any = [];
  loader: boolean = false;
  doc;
  newdisplay: boolean = false;
  IsBtnStageChecked: boolean = false;

  constructor(
    private http: HttpClient,
    private show: ShowFormService,
    private globalArray: GlobalStageArrayService, private marked: MarkedService,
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
  }

  ngOnInit() {
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(14);
    this.commonInfo = this.CRS.decryptService('commonInfo', true);
    this.getLeadDetail()

  }
  //Implement for get guardian pan details
  async getLeadDetail() {
    try {
      const details = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_GUARDIAN_PAN, { "eKYCId": this.commonInfo.eKycId })
      if (details) {
        this.guardianPanDetail = details;
        const [datePart] = (this.guardianPanDetail.guardianDOB || '').split(' ');
        this.customerDOB = datePart ? datePart.split('/') : [];
        this.getDoc();
        this.CRMS.getRemarks();
        this.cd.detectChanges();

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
          if (element.documentType == "Guardian_Pan") {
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
    this.CRMS.checkStage(this.commonInfo.eKycId,stage,'',this.rejected).then(
        (val: any) => {
          this.CRMS.updateCommonInfo(parseInt(stage))
          this.globalArray.setStageArrayHighlight(stage + 1);
          this.globalArray.setStageArrayHide(stage, true);
          this.globalArray.setStageArrayEnabled(stage + 1, true);
          //SET IsChecked True When Click Checked
          this.rejected==0 ? this.marked.changeMessage("guardianPanChecked") : this.marked.changeMessage("guardianPanRejected");
          this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
          this.loader = false
          this.show.changeMessage("Guardian Details");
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
