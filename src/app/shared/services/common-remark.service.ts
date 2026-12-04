import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { RequestEnumService } from './request-enum.service';
import { CommonRequestService } from './common-request.service';
import { GlobalStageArrayService } from './globalservice';
import { ShowFormService } from 'src/app/features/dashboard/show-form.service';
import { MarkedService } from 'src/app/features/dashboard/marked.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonRemarkService {
  commonInfo: any;
  remarkData: any = [];
  RMDdetails: any;
  private remarkDataSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  public remarkData$: Observable<any> = this.remarkDataSubject.asObservable();

  constructor(
    private http: HttpClient,
    private REQ: RequestEnumService,
    private CRS: CommonRequestService,
    private globalArray: GlobalStageArrayService,
    private mark: MarkedService,
    // public cd: ChangeDetectorRef
  ) {
    this.RMDdetails = this.CRS.decryptService('userDetail', true);
  }

  /**Implement for resolve remark*/
  resolveRemark(fieldId, ekycId) {
    const param = {
      "ekycApplicationId": ekycId,
      "remarkfieldId": fieldId,

    };
    this.http.post(this.REQ.RESOLVED_KYC_REMARKSSTATUS, this.CRS.setRequestParam(param)).subscribe((res: any) => {
      // Optimistic local update so UI updates immediately
      try {
        if (this.remarkData) {
          if (this.remarkData.rejectedRemarks) {
            this.remarkData.rejectedRemarks = this.remarkData.rejectedRemarks.filter((r: any) => r.remark_field != fieldId);
          }
          if (this.remarkData.unreadRemarks) {
            this.remarkData.unreadRemarks = this.remarkData.unreadRemarks.filter((r: any) => r.remark_field != fieldId);
          }
          // emit update
          this.remarkDataSubject.next(this.remarkData);
          try { this.CRS.encryptService('commonInfo', this.remarkData); } catch (e) {}
        }
      } catch (e) {}

      // Refresh authoritative data from server shortly after
      setTimeout(() => this.getRemarks(), 250);
    });
  }

  /**Implement for show remark*/
  showRemark(fieldid, ekycId) {
    const param = {
      "eKYCId": ekycId,
      "remark_fieldId": fieldid,

    };
    return this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_ALL_KYC_REMARKS_BY_ID, param);
  }

    /**Implement for check remark status */
    checkRemarkStatus(remarkId) {
      const param = {
        "RemarkId": remarkId,
      };
      return this.http.post(this.REQ.CHANGE_KYC_REMARKREADSTATUS,this.CRS.setRequestParam(param));
    }
    /**Implement for check stage */
    checkStage(ekycId,stageId,userId,rejectedId){
      const param = {
        "eKYCId": ekycId,
        "stageId": stageId,
        "isRejected": rejectedId
  
      };
      return this.CRS.setGetData(environment.newKYCAPI + this.REQ.CHECK_STAGE_FORKYCUSER,param);
    }

    /**Implement for save ekyc remark */

    // this.CRS.setGetData(environment.newKYCAPI + this.REQ.SAVE_EKYC_REMARKS, param)

    async saveKycRemarks(fieldId,ekycApplicationId,remarks,userId,isReject){
      let param = {
        "remark_field": fieldId,
        "eKYCId": ekycApplicationId.toString(),
        "remarks": remarks,
        "remarkBy": userId,
        "isReject": isReject
      };
      return await this.CRS.setGetData(environment.newKYCAPI + this.REQ.SAVE_EKYC_REMARKS, param);
    }

  async getRemarks() {
    const commonInfo = this.CRS.decryptService('commonInfo', true);
    try{
    const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EKYC_REMARKS, { eKYCId: commonInfo.eKycId });
      this.remarkData = detail;
      // emit updated remark data
      try { this.remarkDataSubject.next(this.remarkData); } catch (e) {}
      this.remarkData.eKycApplicationId =  this.remarkData.eKycId
      this.CRS.encryptService('commonInfo', this.remarkData);

      const rawNextStage = this.remarkData.kycUserNextStage;
      const isWithinGuardianBlock = [14, 15, 16].includes(rawNextStage);
      const kycUserNextStage = isWithinGuardianBlock ? 4 : rawNextStage;

      for (let enb = 1; enb <= kycUserNextStage; enb++) {
        this.globalArray.setStageArrayEnabled(enb, true);
      }

      for (let hd = 1; hd < kycUserNextStage; hd++) {
        this.globalArray.setStageArrayHide(hd, true);
      }

      /** Highlight Side bar */
      this.globalArray.setStageArrayHighlight(kycUserNextStage);

      // Minor accounts route through 3 extra guardian stages (StageId 14/15/16) that sit
      // outside the sequential 1..N numbering above - see dashboard.component.ts's openForm
      // for the same logic on initial load. This runs far more often (every stage-component
      // load calls getRemarks()), so it needs the identical catch-up.
      const leadDetail = this.CRS.decryptService('leadDetail', true);
      if (leadDetail && (leadDetail.AccountType || '').toUpperCase() === 'MINOR') {
        const guardianStagesDone = isWithinGuardianBlock
          ? [14, 15, 16].filter(id => id <= rawNextStage)
          : (rawNextStage >= 5 ? [14, 15, 16] : []);
        guardianStagesDone.forEach(id => {
          this.globalArray.setStageArrayEnabled(id, true);
          this.globalArray.setStageArrayHide(id, true);
        });
      }

      /** For IsReject Side bar */
      // Backend still reports these remark fields under a stale stage number -
      // force them onto the correct screen's real StageId instead.
      const STAGE_REMARK_OVERRIDES = [
        { stageId: 14, remarkFields: [78, 79, 80, 81, 82, 83, 84, 85] }, // Guardian PAN / Details
        { stageId: 16, remarkFields: [88, 93] },                        // Guardian Address
        { stageId: 7,  remarkFields: [99] },                            // Document Upload
      ];
      const resolveStageId = (item) => {
        const override = STAGE_REMARK_OVERRIDES.find(g => g.remarkFields.includes(item.remark_field));
        return override ? override.stageId : item.stage;
      };
      const map = new Map();
      if (this.remarkData.rejectedRemarks != null) {
        for (const item of this.remarkData.rejectedRemarks) {
          if (item.isReject) {
            const stageId = resolveStageId(item);
            if (!map.has(stageId)) {
              map.set(stageId, true);
              this.globalArray.setStageArrayReject(stageId, item.isReject);
            }
          }
        }
      }
      // no-op: components subscribe to remarkData$ to react
    }
  finally{}
  }

  getSidebarAccepted(feildId) {
    if (this.remarkData && this.remarkData.rejectedRemarks) {
      const found = this.remarkData.rejectedRemarks.find((x: any) => (x.remark_field == feildId && x.isReject === true));
      if (found) {
        return 'removereject';
      }
    }
    return '';
  }

  getSidebarClassRejected(feildId) {
    if (this.remarkData.rejectedRemarks) {
      if (this.remarkData.rejectedRemarks.find(x => (x.remark_field == feildId && x.isReject))) {
        return "closeTrue";
      }
    } else {
      return "";
    }
  }

  getSidebarClass(fieldId: number): string | null {
    if (this.remarkData && this.remarkData.unreadRemarks) {
      if (this.remarkData.unreadRemarks.find(x => (x.remark_field === fieldId && x.remarkBy !== this.RMDdetails.userId))) {
        return 'new_comment';
      }
    }
    return '';
  }


  //implement for update stage array
  updateStageArray(stage: number, isRejected: boolean): void {
    this.globalArray.setStageArrayHide(stage, true);
    this.globalArray.setStageArrayEnabled(stage + 1, true);
   
    this.globalArray.setStageArrayReject(stage, isRejected);
  }

  //implement for updateCommonInfo
  updateCommonInfo(stage: number): any {
    const item = this.CRS.decryptService('commonInfo', true);
    Object.assign(item, {
      stageId: stage,
      kycUserNextStage: stage + 1,
    });
    this.CRS.encryptService('commonInfo', item);
    return item;
  }


}
