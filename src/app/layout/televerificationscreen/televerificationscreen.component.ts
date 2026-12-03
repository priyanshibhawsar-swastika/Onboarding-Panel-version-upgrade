import { Component, OnInit } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Router, NavigationEnd } from '@angular/router';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';
@Component({
    selector: 'app-televerificationscreen',
    templateUrl: './televerificationscreen.component.html',
    styleUrls: ['./televerificationscreen.component.scss', '../../../styles/_responsive.scss'],
    standalone: false
})
export class TeleverificationscreenComponent implements OnInit {

  constructor(
    private http: HttpClient,
    private Authentication: AuthenticationService,
    private route: Router,public Helper:HelperService) { }
  userDetail;
  televerifyData;
  searchText;
  searchOpen: boolean = false;
  remarkId = -1;
  remarks;
  remarkBySignalR;
  userDept;
  isDesc;
  column;
  sort;
  ngOnInit() {
    // this.userDetail = JSON.parse(localStorage.getItem("userDetail"));
    let userData = JSON.parse(localStorage.getItem('userDetail'))
    this.userDetail = this.Authentication.decryptService(userData); 
    this.getTeleverificationData();
  }

  getTeleverificationData() {
    const param = {
      "UserId": this.userDetail.userId,
    };
    let url = environment.APIBaseUrl + "api/Feedback/GetAllCallfeedbackForKycUsers";
    this.http.post(url,this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.televerifyData = val.data;
        },
        error => {
          console.log(error)
        }
      )
  }

  moveToDashboard(statusId) {
    localStorage.setItem("statusId", statusId);
    this.route.navigate(['ekyc/dashboard'])
  }
}
