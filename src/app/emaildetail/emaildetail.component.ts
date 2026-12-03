import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthenticationService } from '../building-blocks/authentication/authentication.service';

@Component({
    selector: 'app-emaildetail',
    templateUrl: './emaildetail.component.html',
    styleUrls: ['./emaildetail.component.scss'],
    standalone: false
})
export class EmaildetailComponent implements OnInit {
  param1: any;
  clientDetails: any;

  constructor(private route: ActivatedRoute, private httpClient: HttpClient, private Authentication: AuthenticationService) {
    this.param1 = this.route.snapshot.queryParams.cid;
    const param = {customerid :this.param1}
    let url = environment.APIBaseUrl + "api/Customer/GetCustomerTemplateDetails";
    this.httpClient.post(url,this.Authentication.setRequestParam(param), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          console.log(val.data)
          this.clientDetails = val.data;
        },
        error => {
          console.log(error)
        }
      )
    
  }

  ngOnInit() {
    alert("dccd")
  }

}
