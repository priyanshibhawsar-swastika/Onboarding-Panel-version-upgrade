import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectionStrategy, OnChanges, SimpleChanges, NgZone, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { ShowFormService } from '../show-form.service';
import { interval, BehaviorSubject, Subscription } from 'rxjs';
// import { ElementInstructionMap } from '@angular/animations/browser/src/dsl/element_instruction_map';
import { PanComponent } from '../pan/pan.component';
import { BasicDetailsComponent } from '../basic-details/basic-details.component';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';

@Component({
    providers: [PanComponent, BasicDetailsComponent],
    selector: 'app-form-layout',
    templateUrl: './form-layout.component.html',
    styleUrls: ['./form-layout.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class FormLayoutComponent implements OnInit, OnDestroy {
  message: string;
  getData = '';
  userType;
  kycDetails;
  subscription: Subscription;
  stageStatus: number;
  remarks;
  userDetail;
  showPanStage:boolean = false;
  tabstatus;

  stageList: any[] = [
    { StageId: 1,  StageName: 'PAN',               messageKey: 'pan' },
    { StageId: 3,  StageName: 'Basic Details',      messageKey: 'basic' },
    { StageId: 4,  StageName: 'Address',            messageKey: 'address' },
    { StageId: 14, StageName: 'Guardian PAN',       messageKey: 'guardianPan',     minorOnly: true },
    { StageId: 15, StageName: 'Guardian Details',   messageKey: 'guardianDetails', minorOnly: true },
    { StageId: 16, StageName: 'Guardian Address',   messageKey: 'guardianAddress', minorOnly: true },
    { StageId: 5,  StageName: 'Regulatory Info',    messageKey: 'regulatory' },
    { StageId: 6,  StageName: 'Segments',           messageKey: 'segment',    hideIfReKra: true },
    { StageId: 7,  StageName: 'Document Upload',    messageKey: 'upload' },
    { StageId: 8,  StageName: 'Brokerage',          messageKey: 'brokerage',  hideIfReKra: true },
    { StageId: 9,  StageName: 'Additional Details', messageKey: 'additional' },
    { StageId: 10, StageName: 'Review',             messageKey: 'review',     noReject: true },
  ];
  messageChecked: string;
  // testEmitter$ = new BehaviorSubject<string>(this.messageChecked);
  StageArray: any = [];
  IsHighlight: any;
  focusLink: any;
  showPanStageSub : Subscription
  addressData: any = [];
  additionalDetails: any = [];
  hidebrokerage: boolean = false;
  brokerageArray: any;
  stock: any;
  derivatives: any;
  currency: any;
  commodities: any;
  leadDetail: any = [];
  currentMessageSubs: Subscription;
  activeStage: any = "PAN";
  private remarkSub: Subscription | undefined;
  constructor( private ngZone: NgZone, private show: ShowFormService, private globalArray: GlobalStageArrayService, 
    private mark: MarkedService, public cd: ChangeDetectorRef, private CRS: CommonRequestService, private CRMS: CommonRemarkService) {


    this.kycDetails =  this.CRS.decryptService('commonInfo', true);
    this.userDetail = this.CRS.decryptService('userDetail', true);
    this.userType = localStorage.getItem("userDept");
    this.leadDetail = this.CRS.decryptService('leadDetail', true);
    this.setStageVisibility();
    this.show.messageSource.subscribe((res: any) => {
      this.activeStage = res;
      this.cd.markForCheck();
    });
    // this.getBrokerageData()
  }
  ngOnInit() {
    this.currentMessageSubs = this.mark.currentMessage.subscribe((message) => {
      this.messageChecked = message;
      this.refreshRejectedFlags();
      if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
    });

    this.show.currentMessage.subscribe(message => this.message = message);

    this.remarks = this.kycDetails.unreadRemarks;
    this.StageArray = JSON.parse(localStorage.getItem("StageArray"))
    // Subscribe to remark data updates to refresh UI for OnPush component
    this.remarkSub = this.CRMS.remarkData$.subscribe((data) => {
      if (data) {
        this.kycDetails = data;
        this.remarks = this.kycDetails.unreadRemarks;
        if (!this.cd['destroyed']) {
          this.cd.markForCheck();
        }
      }
    });
    
  }

  ngOnDestroy(){
    if (this.currentMessageSubs) {
      this.currentMessageSubs.unsubscribe();
    }
  }
    
  //implement for whether a stage row is shown in the sidebar at all (computed once - ReKYC
  //status and account type don't change mid-session)
  setStageVisibility() {
    const isMinor = this.leadDetail.AccountType==='MINOR'
    this.stageList.forEach(stage => {
      if (stage.minorOnly) {
        stage.isActive = isMinor;
      } else {
        stage.isActive = !stage.hideIfReKra || !this.leadDetail.isReKra;
      }
    });
  }

  //implement for the "rejected" badge state per stage - recomputed whenever messageChecked changes
  refreshRejectedFlags() {
    this.stageList.forEach(stage => {
      stage.isRejected = !stage.noReject && (
        this.messageChecked == stage.messageKey + 'Rejected' ||
        this.globalArray.getStageArrayReject(stage.StageId) == true
      );
    });
  }

  getSidebarClass(stageId) {
    this.remarks = this.kycDetails.unreadRemarks;
    if (this.remarks == null) {
      return null
    }
    if (this.remarks.find(x => x.stage == stageId && x.remarkBy != this.userDetail.userId))
      return "new_comment comment";
    else
      return "";

  }


  showForm(value) {
    this.activeStage = value
    this.show.changeMessage(value);
  }
}
