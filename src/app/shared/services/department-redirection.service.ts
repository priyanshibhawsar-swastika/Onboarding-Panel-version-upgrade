import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class DepartmentRedirectionService {

  constructor(private router: Router) { }
  checkDepartment(departMent) {
    if (departMent == 'Administrator' || departMent == 'HR' || departMent == 'CompanyAdmin' || departMent == 'Compliance') {
      return this.router.navigate(['ekyc/admin']);
    }
    else if (departMent == 'HelpDesk') {
      return this.router.navigate(['ekyc/helpdesk']);
    }
    else if (departMent == 'Auditor') {
      return this.router.navigate(['ekyc/auditor']);
    }
    else if (departMent == 'SALES') {
      return this.router.navigate(['ekyc/rmdashboard']);
    }
    else if (departMent == 'KYC') {
      return this.router.navigate(['ekyc/dashboard']);
    }
    else if (departMent == 'TSBackOffice') {
      return this.router.navigate(['ekyc/backoffice']);
    }
    else if (departMent == 'Modification') {
      return this.router.navigate(['ekyc/modification']);
    }
    else if (departMent == 'KYCPayment') {
      return this.router.navigate(['ekyc/payments']);
    }
    else if (departMent == 'RBH') {
      return this.router.navigate(['ekyc/RBH']);
    }
    else if (departMent == 'BM') {
      return this.router.navigate(['ekyc/BM']);
    }
  }
}
