import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { DepartmentRedirectionService } from 'src/app/shared/services/department-redirection.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { environment } from 'src/environments/environment';
import { ShowFormService } from 'src/app/features/dashboard/show-form.service';

// @ts-ignore
var AES256 = require('aes-everywhere');

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
    standalone: false
})
export class SidebarComponent implements OnInit {
    baseURL = environment.jarvisBaseURL;
    showMenu: string = '';
    sidenavWidth = 60;
    hideName: boolean = true;
    user_details;
    userDept: any;
    activeHome: boolean = true;
    clientUpdatinLink:any
    actualUserDept: any;

    @HostListener('window:popstate', ['$event'])
    onBrowserBack(event: PopStateEvent) {
        const currentPath = window.location.pathname;
        this.updateDepartment(currentPath);
    }
    constructor(public router: Router,private http: HttpClient, public CRS:CommonRequestService,
        public DRS:DepartmentRedirectionService,private REQ:RequestEnumService,private SFS:ShowFormService) {
        this.user_details = this.CRS.decryptService('userDetail', true);
        let dpartment = localStorage.getItem("userDept");
        this.userDept = dpartment.trim();
        this.actualUserDept = localStorage.getItem("actualUserDept")? localStorage.getItem("actualUserDept").trim():'';
       
    }
    addExpandClass(element: any) {
        if (element === this.showMenu) {
            this.showMenu = '0';
        } else {
            this.showMenu = element;
        }
    }
    increase() {
        this.sidenavWidth = 255;
        this.hideName = false;
        //this.addClass='test';
    }
    decrease() {
        this.sidenavWidth = 60;
        this.hideName = true;
    }
    updateDepartment(currentPath: string): void {
        const departmentMap: Record<string, string> = {
            '/ekyc/dashboard': 'KYC',
            '/ekyc/modification': 'Modification',
            '/ekyc/admin': 'Administrator'
        };

        const department = departmentMap[currentPath];

        if (department) {
            localStorage.setItem('userDept', department);
            this.SFS.updateDepartMent.emit(department);
        }
    }
    updateDepartMent(department){
        localStorage.setItem("userDept",department);
        window.location.reload();
       
       
    }

    onLoggedout() {
        const httpOptions = {
            headers: new HttpHeaders({
              'Authorization': 'Bearer ' + localStorage.getItem('jarvisToken'),
            })
          };
        const param = {
          employeeId: this.user_details.employeeId ? Number(this.user_details.employeeId) : null, //localStorage.getItem('employee_id')  
          apiAccessKey : this.CRS.decryptService('logoutKey', false), //localStorage.getItem('logoutKey'), //localStorage.getItem('api_accesskey').toString(),
          Medium: 'ONBOARDING',
          UserId: this.user_details.userId,
          EmailAddress: this.user_details.emailId,
          EkycToken: localStorage.getItem('Token'),
          deviceId: null
        };
        this.http.post(this.REQ.USER_LOGOUT, param).subscribe((val: any) => {    
          this.user_details = '';
          localStorage.clear();
          this.router.navigate(['ekyc/login']);
        },
        );
      }


    goToHome(){
        this.DRS.checkDepartment(this.userDept)
        this.activeHome = true
        
    }
    
    public ngOnInit() {
        $(document).ready(function () {
            $("button").click(function () {

            });
        });
    }  

}

