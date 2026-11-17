import { HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {tap} from 'rxjs/operators'
import {Router} from '@angular/router';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiPrifixInterceptorService {

  constructor() { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if(request.url.includes('auth/api/token/GetAPIAccessKey') || request.url.includes('auth/api/login/GenerateOTP') || request.url.includes('auth/api/login/VerifyOTP') || request.url.includes('auth/api/Login/VerifyTOTP') || request.url.includes('auth/api/Login/SetupTOTP') || request.url.includes('auth/api/login/SetupMPIN') || request.url.includes('auth/api/login/VerifyMPIN') || request.url.includes('auth/api/user/LogoutV1')){
      request = request.clone({
        // url: request.url
        url: environment.jarvisBaseURL + request.url
      });
    }
    //for nw server api
    else if(request.url.includes('KycStatus/ChangeStatusAuthorize') || request.url.includes('PhysicalClients/DownloadSampleExcel') || request.url.includes('Client/ZeroBrokerageEntry') || request.url.includes('PhysicalClients/BulkSendModificationCommunication')){
      request = request.clone({
        // url: request.url
        url: environment.eKYCNewAPI + request.url
      });
    }
    //tradingo admin apis
    else if(request.url.includes(environment.tradingoAdminUrl) || request.url.includes(environment.tradingoKBUrl) || request.url.includes(environment.tradinGoUrl) || request.url.includes(environment.researchUrl) ||  request.url.includes(environment.newKYCAPI)){
      request = request.clone({
        url: request.url
      });

    }
    else{
      request = request.clone({
        // url: request.url
        url: environment.APIBaseUrl + request.url
      });
    }


    return next.handle(request);
    
  }

  
}
