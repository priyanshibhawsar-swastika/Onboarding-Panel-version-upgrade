import { Component, OnInit } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { CallbackResponse } from 'src/app/shared/services/CallbackResponse';
import { CallbackRemarks } from 'src/app/shared/services/CallbackRemarks';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CallFeedback } from 'src/app/shared/services/CallFeedback';
import { ToastrService } from 'ngx-toastr';
import { GlobalStageArrayService } from '../../../shared/services/globalservice';
import { Router } from '@angular/router';
import { MarkedService } from '../marked.service'
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { ShowFormService } from '../show-form.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
//import { GlobalStageArrayService } from 'src/app/shared/services/globalservice';
@Component({
    selector: 'app-televerification',
    templateUrl: './televerification.component.html',
    styleUrls: ['./televerification.component.scss'],
    standalone: false
})
export class TeleverificationComponent implements OnInit {
  showNumber;
  remark_status_id: any;
  constructor(
    private modalService: NgbModal,
    private http: HttpClient,
    private formBuilder: FormBuilder,
    private toaster:ToastrService,
    private Authentication : AuthenticationService,
    private globalArray:GlobalStageArrayService,
    private mark: MarkedService,
    private ngxLoader: NgxUiLoaderService,
    private showFormService: ShowFormService,
    private CRS:CommonRequestService
  ) { }

  closeResult: string;
  callbackResponseDcs: Array<CallbackResponse> = [];
  callbackRemarksDcs: Array<CallbackRemarks> = [];
  callFeedbackDcs:  Array<CallFeedback> = []; 
  OtherFieldSet: boolean = false;
  contact_details: any;
  userDetail: any;
  CustomerName: string;
  public SystemDateTime: any;
  feedbackForm: FormGroup;
  openBox:boolean=false;
  openClientFeedbackPopup:boolean=false;

  ngOnInit() {
    this.SystemDateTime = new Date().toLocaleString();
    this.createForm();
    this.userDetail = this.CRS.decryptService('userDetail', true);
    this.contact_details = this.CRS.decryptService('commonInfo', true); 
    this.GetCallbackResponseMaster();
    this.GetFeedbacks();
  }
  openForm(){
this.openBox=true;
  }
  openClientFeedback(){
this.openClientFeedbackPopup=true;
  }

  eKycAcceptedByAppId(status,stage) {
    this.ngxLoader.start();
    const rejparam = {
      "eKycAppId": this.contact_details.eKycId,
      "StatusId": status,
      "UserId": this.userDetail.userId
    };
    let url = environment.eKYCNewAPI + "api/AppStatusV2/ChangeStatusAuthorize"
    this.http.post(url,this.Authentication.setRequestParam(rejparam), this.Authentication.getheader())
      .subscribe(
        (res:any) => {
          if (res.data) {
            const param = {
              "EkycAppId": this.contact_details.eKycId,
              "StageId": stage,
              "KycUserId": this.userDetail.userId,
              "IsRejected": false
            };
      
            let url = environment.APIBaseUrl + "api/Review/CheckStageForKycUser";
            this.http.post(url, this.Authentication.setRequestParam(param), this.Authentication.getheader())
              .subscribe(
                (val: any) => {
      
                  // let item = JSON.parse(localStorage.getItem("commonInfo"));
                  let data = JSON.parse(localStorage.getItem('commonInfo'))
                  let item = this.Authentication.decryptService(data); 
                  item['stageId'] = stage;
                  item['kycUserNextStage'] = stage;
                  // localStorage.setItem('commonInfo', JSON.stringify(item));
                  localStorage.setItem('commonInfo', JSON.stringify(this.Authentication.encryptService(item)));
                  //SET IsChecked True When Click Checked
                  this.globalArray.setStageArrayHide(stage, true);
                  this.globalArray.setStageArrayEnabled(stage, true);
                  this.globalArray.setStageArrayHighlight(stage);
                  this.mark.changeMessage("reviewChecked");
                  this.showFormService.changeStatus.emit(true);
                  this.ngxLoader.stop();
                },
                error => {
                  console.log(error)
                  this.ngxLoader.stop();
                }
              )
          
          }
          else {
            alert("Error");
          }
        },
        error => {
          console.log(error)
        }
      )
  }

  eKycRejectedByAppId(status) {
    const rejparam = {
      "eKycAppId": this.contact_details.eKycId,
      "StatusId": status,
      "UserId": this.userDetail.userId
    };
    let url = environment.APIBaseUrl + "api/AppStatusV2/ChangeStatusReject";
    this.http.post(url,this.Authentication.setRequestParam(rejparam), this.Authentication.getheader())
      .subscribe(
        (res: any) => {
          if (res.data) {        
            this.showFormService.changeStatus.emit(true);               
          }
          else {
            alert("Error");
          }
        },
        error => {
          console.log(error)
        }
      )
  }
  createForm() {
    this.feedbackForm = this.formBuilder.group({
      callbackresponseid: ['', Validators.required],
      callbackremarksid: ['', Validators.required],
      otherremarks: [''],
      date: [''],
      time: ['']            
    });
  }

  GetCallbackResponseMaster() {
    let url = environment.APIBaseUrl + "api/MastersV2/GetCallbackResponseMaster";
    this.http.post(url, null,this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.callbackResponseDcs = val.data;
          if (this.callbackResponseDcs) {
            let callbackResponseId = this.callbackResponseDcs[0].CallbackResponseId;
            this.feedbackForm.patchValue({
              callbackresponseid: callbackResponseId
            });
            this.GetCallbackRemarksByResponseId(callbackResponseId)
          }
        },
        error => {
          console.log(error)
        }
      )
  }

  GetCallbackRemarksByResponseId(callbackResponseId) {
    const param = { "CallbackResponseId": callbackResponseId };
    let url = environment.APIBaseUrl + "api/MastersV2/GetCallbackRemarksByResponseId";
    this.http.post(url, this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.callbackRemarksDcs = val.data;
          this.OtherFieldSet = false;
          if (this.callbackRemarksDcs) {
            let CBResponseId = this.callbackRemarksDcs[0].CallbackRemarksId;
            this.feedbackForm.patchValue({
              callbackremarksid: CBResponseId
            });
            let CBRDisplayText = this.callbackRemarksDcs[0].DisplayText;
            if (CBRDisplayText.toLowerCase() == "other") {
              this.OtherFieldSet = true;
            } else {
              this.OtherFieldSet = false;
            }
          }
        },
        error => {
          console.log(error)
        }
      )
  }

  OnRemarksChange(CBRemarksId) {
    this.remark_status_id=CBRemarksId;
    let CBRDisplayText = this.callbackRemarksDcs.find(x => x.CallbackRemarksId == CBRemarksId).DisplayText;
    if (CBRDisplayText.toLowerCase() == "other") {
      this.OtherFieldSet = true;
    } else {
      this.OtherFieldSet = false;
    }
  }

  openFrom(content) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }
  
  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }

  onSubmit(feedback) {
    
    const param = {
      "EkycAppId": this.contact_details.eKycId,
      "CallbackRemarksId": feedback.value.callbackremarksid,
      "Remarks": feedback.value.otherremarks,
      "CallbackDateTime": new Date(feedback.value.date + " " + feedback.value.time),
      "CreatedBy": this.userDetail.userId
    };

    let url = environment.APIBaseUrl + "api/Feedback/AddFeedback";
    this.http.post(url, this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.toaster.success('Feedback Submitted', 'Success!');
          this.openClientFeedbackPopup=false;
          this.GetFeedbacks();
                       
        },
        error => {
          console.log(error);
          this.toaster.error('Please check feedback', 'Error!');
        }
      )
  }

  GetFeedbacks() {
      
    const param = { "EkycAppId": this.contact_details.eKycId };
    let url = environment.APIBaseUrl + "api/Feedback/GetFeedbacks";
    this.http.post(url,this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.callFeedbackDcs = val.data;
        },
        error => {
          console.log(error)
        }
      )
  };
}
