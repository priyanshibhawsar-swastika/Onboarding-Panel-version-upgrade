import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from "@angular/common/http";
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private messageSource = new BehaviorSubject('default message');
  currentMessage = this.messageSource.asObservable();
  remarkSubmitted: [];
  constructor(private http: HttpClient,private CRS: CommonRequestService,private REQ : RequestEnumService) { }
  changeMessage(message) {   
    this.http.post(this.REQ.SAVE_KYC_REMARKS, this.CRS.setRequestParam(message))
      .subscribe(
        (val: any) => {       
          this.remarkSubmitted =this.CRS.getResponse(val);         
        },
        error => {
          console.log(error)
        }
      )
    this.messageSource.next(message);   

  }

}
