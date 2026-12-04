import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HelperService } from 'src/app/shared/services/helper.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
@Component({
    selector: 'app-remark-page',
    templateUrl: './remark-page.component.html',
    styleUrls: ['./remark-page.component.scss'],
    standalone: false
})
export class RemarkPageComponent implements OnInit {

  constructor(private http: HttpClient,
   public Helper: HelperService, private CRS: CommonRequestService, private REQ: RequestEnumService, private toaster: ToastrService,) { }
  reviewData;
  userDetails;
  date;
  searchText;
  remarkId = -1;
  remarks;
  remarksSend = '';
  remark_feild_list;
  remark_feild;
  latest_messageId;
  isActive;
  userDept;
  isDesc;
  column;
  filter: boolean = false;
  openRemarkData: boolean = false;
  ngOnInit() {
    this.remarkId = -1;
    this.userDetails = this.CRS.decryptService('userDetail', true);
    //this.OnStatusClick(4);
    this.getAllRemarkList(4);
  }
  toggleSidebar() {

  }

  openSearch() {
    this.filter = true;
  }

  closeSearch() {
    this.filter = false;
    this.searchText = '';
  }

  async getAllRemarkList(status){
    this.remarkId = -1;
    this.reviewData = [];
    const param = {
      "UserId": this.userDetails.userId,
      "statusId": status
    };
    try {
      const remarKList =await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_ALL_REMARKS_FOR_KYCUSERS, param);
      this.isActive = status;
      if (remarKList) {
        this.reviewData = remarKList;
        this.date = this.reviewData.remark_date;
      }
    } catch { }
  }


  openRemark(i, isOpen) {
    this.remarkId = isOpen ? i : -1;
    this.openRemarkData = isOpen;
  }

  async getRemarkDetail(ekycId, remark_feild){
    this.remark_feild = remark_feild;
    const param = {
    'eKYCId': ekycId,
    'remark_fieldId': parseInt(remark_feild),
    };
    try{
      let remarkField = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.GET_ALL_KYC_REMARKS_BY_ID, param);
      if(remarkField){
        this.remarks = remarkField.sort((a, b) => a.remarkid - b.remarkid);
        let getRemarkList =  await this.CRS.setGetData(environment.newKYCAPI + this.REQ.BIND_REMARKS_FOR_KYCUSERS, {'ekycAppId': ekycId}); 
        this.remark_feild_list = getRemarkList;
      }
    }catch{}finally{}
  }


  getDynamicClasses(remark: any): { [key: string]: boolean } {
    if(remark.remarkByUserType){
      const dynamicClass = this.getSidebarClass(remark.ekycApplicationId);
      return {
          'comment_green': remark.remarkByUserType === 'KYC',
          'comment_purple': remark.remarkByUserType === 'SALES',
          [dynamicClass]: !!dynamicClass // Add the dynamic class if it exists
      };
    } else{
      return {
        'green_bullate': remark.department_name === 'KYC',
        'purple_bullate': remark.department_name === 'SALES',
      }
    }
    
}

  getSidebarClass(feildId) {


    if (this.latest_messageId == feildId) {

      return "unread_comment";
    }
    else
      return "";
  }
  async sendRemarkMsg(remarks, ekycId, remarkId){
    try{
      const validRemark = remarks ? remarks.trim() : remarks;
      if(validRemark){
         const param = {
          "remark_field": remarkId,
          "eKYCId": `${ekycId}`,
          "remarks": remarks,
          "remarkBy": this.userDetails.userId,
          "isReject": false
        };
         let response =  await this.CRS.setGetData(environment.newKYCAPI + this.REQ.SAVE_EKYC_REMARKS, param); 
         if(response){
            this.remarks.push({
            from: this.userDetails.userName,
            remarks: validRemark,
            department_name: "KYC",
            remark_date: response.remark_date
          });
         }
          this.remarksSend = '';
      }else{ this.toaster.error("Please enter a remark.")}
    }catch{}finally{}
  }

}
