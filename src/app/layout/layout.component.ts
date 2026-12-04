import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthenticationService } from '../core/authentication/authentication.service';
import { DepartmentRedirectionService } from '../shared/services/department-redirection.service';
import { CommonRequestService } from '../shared/services/common-request.service';
import { ShowFormService } from '../features/dashboard/show-form.service';
@Component({
    selector: 'app-layout',
    templateUrl: './layout.component.html',
    styleUrls: ['./layout.component.scss'],
    standalone: false
})
export class LayoutComponent implements OnInit {
    constructor(private CRS:CommonRequestService, private DRS:DepartmentRedirectionService,private SFS:ShowFormService) { 
        this.SFS.updateDepartMent.subscribe((val:any)=>{
            this.userDept = val
            localStorage.getItem("userDept")
            this.DRS.checkDepartment(this.userDept)
        })
    }
    userDept;
    user;
    ngOnInit() {
        let dpartment = localStorage.getItem("userDept");
        this.userDept = dpartment.trim()
        this.user = this.CRS.decryptService('userDetail', true);
        this.DRS.checkDepartment(this.userDept)
       
    }


}
