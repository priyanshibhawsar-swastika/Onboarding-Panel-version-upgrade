import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { FormControl, FormGroup } from '@angular/forms';
import { ShowFormService } from '../show-form.service';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { MarkedService } from '../marked.service';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { RemarkComponent } from '../remark/remark.component';
import { environment } from 'src/environments/environment';
@Component({
    selector: 'app-brokrage',
    templateUrl: './brokrage.component.html',
    styleUrls: ['./brokrage.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class BrokrageComponent implements OnInit {
  @ViewChild('remarkModal', { static: false }) remarkModal!: RemarkComponent;
  pandata = [];
  brokerage: FormGroup;
  brokerge_Details: any = [];
  user;
  user_details;
  IsBtnStageChecked: boolean = false;
  newdisplay: boolean =false;
  description;
  stock_delivery_slot: any;
  stock_intraday_slot: any;
  brokerage_future_slot: any;
  brokerage_option_slot: any;
  currency_future_slot: any;
  currency_option_slot: any;
  commodities_future_slot: any;
  commodities_option_slot: any;
  additionalDetails: any = [];
  leadDetail: any = [];  
  brokerageArray = [];
  stock;
  derivatives;
  currency;
  commodities;
  stock_delivery;
  stock_intraday;
  brokerage_future;
  brokerage_option;
  currency_future;
  currency_option;
  commodities_option;
  commodities_future;
  remarks;
  name = '';
  feild_id;
  isRejected: boolean = false;
  rejected: Number;
  brokerage_data;
  brokerage_image;
  fieldIds: number[] = [41];
  brokerageDoc: any;
  loader: boolean;

  constructor(private mark: MarkedService, private http: HttpClient,
    private show: ShowFormService,
    private globalArray: GlobalStageArrayService,  
    private modalService: NgbModal,
    public CRMS:CommonRemarkService,
    public CRS:CommonRequestService,
    public cd: ChangeDetectorRef,
    private REQ:RequestEnumService,public Helper:HelperService) {
    this.leadDetail = this.CRS.decryptService('leadDetail', true);
      this.CRS.downloadedFile.subscribe((res:any) => {
        this.brokerageDoc = res;
        this.newdisplay = true;
      })
      this.brokerge_Details = this.CRS.decryptService('commonInfo', true);
  }
  ngOnInit() {

    //Return Hide value to Parm for button Hide/Show   
    this.IsBtnStageChecked = this.globalArray.getStageArrayHide(8);
    this.user = localStorage.getItem("userDept");
    this.user_details = this.CRS.decryptService('userDetail', true);
    // this.brokerge_Details = JSON.parse(localStorage.getItem("commonInfo"));
    
    this.getBrokerageData();


    this.brokerage = new FormGroup({
      del_stock: new FormControl(),
      intra_stock: new FormControl(),
      future_der: new FormControl(),
      option_der: new FormControl(),
      future_curr: new FormControl(),
      option_curr: new FormControl(),
      future_comm: new FormControl(),
      option_comm: new FormControl(),
      contract_note: new FormControl(),
      turn_over: new FormControl(),
    });

    this.additionalDetails = this.CRS.decryptService('additionalDetails', true);
  }


  onSelectFileFront(event) {
    if (event.target.files && event.target.files[0]) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]); // read file as data url
      reader.onload = (event) => { // called once readAsDataURL is completed      
      }
    }
  }

  
    //Implement for get brokerage data
  async getBrokerageData() {
    try {
      const brokerageData = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_EXIST_BROKERAGE, { "eKycId": this.brokerge_Details.eKycId })
      if (brokerageData && brokerageData.isPremium) {
        this.stock_delivery = brokerageData.stockDeliver;
        this.stock_delivery_slot = brokerageData.stockDeliverSlot;
        this.stock_intraday = brokerageData.stockIntraday;
        this.stock_intraday_slot = brokerageData.stockIntradaySlot;
        this.brokerage_future = brokerageData.der_futures;
        this.brokerage_future_slot = brokerageData.derfuturesSlot;
        this.brokerage_option = brokerageData.der_options;
        this.brokerage_option_slot = brokerageData.deroptionsSlot;
        this.currency_future = brokerageData.cur_future;
        this.currency_future_slot = brokerageData.curFutureSlot;
        this.currency_option = brokerageData.cur_options;
        this.currency_option_slot = brokerageData.curOptionsSlot;
        this.commodities_future = brokerageData.com_futures;
        this.commodities_future_slot = brokerageData.comfuturesSlot;
        this.commodities_option = brokerageData.com_options;
        this.commodities_option_slot = brokerageData.comoptionsSlot;

        this.brokerage_image = brokerageData.documents ? brokerageData.documents.documentBaseUrl + brokerageData.documents.documentUrl : '';
        this.description = brokerageData.documents ? brokerageData.documents.additionalDescription : '';
        this.description = brokerageData.turnOver;
      } else {
        let params = { "companyId": this.leadDetail.assignedTo, SourceId: environment.sourceId }
        this.http.post(environment.newKYCAPI + this.REQ.GET_BROKERAGE_BY_COMPANYID, params).subscribe(
          (val: any) => {
            const brokerageList = this.CRS.getAPIResponse(val)
           if ((brokerageData && !brokerageData.isPremium) || (!brokerageData && (this.brokerge_Details.companyId == 2))) {
              this.brokerageArray = brokerageList[0].brokerageTypeMasters[1].brokerageSubTypeMasters;
              this.stock = this.brokerageArray[0].brokerageSubTypeCategoryMasters;
              this.stock_delivery = this.stock[0].brokerage;
              this.stock_delivery_slot = this.stock[0].brokerageSlot;
              this.stock_intraday = this.stock[1].brokerage;
              this.stock_intraday_slot = this.stock[1].brokerageSlot;
              this.derivatives = this.brokerageArray[1].brokerageSubTypeCategoryMasters;
              this.brokerage_future = this.derivatives[0].brokerage;
              this.brokerage_future_slot = this.derivatives[0].brokerageSlot;
              this.brokerage_option = this.derivatives[1].brokerage;
              this.brokerage_option_slot = this.derivatives[1].brokerageSlot;
              this.currency = this.brokerageArray[2].brokerageSubTypeCategoryMasters;
              this.currency_future = this.currency[0].brokerage;
              this.currency_future_slot = this.currency[0].brokerageSlot;
              this.currency_option = this.currency[1].brokerage;
              this.currency_option_slot = this.currency[1].brokerageSlot;
              this.commodities = this.brokerageArray[3].brokerageSubTypeCategoryMasters;
              this.commodities_future = this.commodities[0].brokerage;
              this.commodities_future_slot = this.commodities[0].brokerageSlot;
              this.commodities_option = this.commodities[1].brokerage;
              this.commodities_option_slot = this.commodities[1].brokerageSlot;
            }
            else {
              this.brokerageArray = brokerageList[0].brokerageTypeMasters[0].brokerageSubTypeMasters;
              this.stock = this.brokerageArray[0].brokerageSubTypeCategoryMasters;
              this.stock_delivery = this.stock[0].brokerage;
              this.stock_delivery_slot = this.stock[0].brokerageSlot;
              this.stock_intraday = this.stock[1].brokerage;
              this.stock_intraday_slot = this.stock[1].brokerageSlot;
              this.derivatives = this.brokerageArray[1].brokerageSubTypeCategoryMasters;
              this.brokerage_future = this.derivatives[0].brokerage;
              this.brokerage_future_slot = this.derivatives[0].brokerageSlot;
              this.brokerage_option = this.derivatives[1].brokerage;
              this.brokerage_option_slot = this.derivatives[1].brokerageSlot;
              this.currency = this.brokerageArray[2].brokerageSubTypeCategoryMasters;
              this.currency_future = this.currency[0].brokerage;
              this.currency_future_slot = this.currency[0].brokerageSlot;
              this.currency_option = this.currency[1].brokerage;
              this.currency_option_slot = this.currency[1].brokerageSlot;
              this.commodities = this.brokerageArray[3].brokerageSubTypeCategoryMasters;
              this.commodities_future = this.commodities[0].brokerage;
              this.commodities_future_slot = this.commodities[0].brokerageSlot;
              this.commodities_option = this.commodities[1].brokerage;
              this.commodities_option_slot = this.commodities[1].brokerageSlot;
            }
            if (!this.cd['destroyed']) {
              this.cd.detectChanges();
            }
          },
          (error) => {

          }
        );
      }
      if (!this.cd['destroyed']) {
        this.cd.detectChanges();
      }
    }
    catch { }

  }


  brokerageImage(){
this.newdisplay = true;
  }
 /**Implement for check stage */
  checked(stage) { 
    this.loader = true
    this.CRMS.checkStage(this.brokerge_Details.eKycId,stage,this.user_details.userId,this.rejected)
      .then(
        (val: any) => {        
          this.CRMS.updateCommonInfo(parseInt(stage))
          this.globalArray.setStageArrayHighlight(stage + 1);
          this.globalArray.setStageArrayHide(stage, true);
          this.globalArray.setStageArrayEnabled(stage + 1, true);
          this.rejected == 0 ? this.mark.changeMessage("brokerageChecked"): this.mark.changeMessage("brokerageRejected")
          this.globalArray.setStageArrayReject(stage, this.rejected ? true: false);
          this.loader = false
          this.show.changeMessage("Additional Details");
        },
        error => {
          this.loader = false
          console.log(error)
        }        
      )
  }


/**implement for show remark list*/
openRemark( feild_id, reject_status, fieldName) {
  this.remarkModal.open({
    fieldId: feild_id,
    isReject: reject_status,
    fieldName: fieldName 
  });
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
