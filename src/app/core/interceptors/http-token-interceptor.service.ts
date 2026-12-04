import {HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {tap} from 'rxjs/operators';
import {Router} from '@angular/router';
// import {StorageService} from '../auth-guard/storage.service';
// import {ToastrService} from 'ngx-toastr';
import {environment} from 'src/environments/environment';
import {CustomService} from 'src/app/shared/services/custom.service';
import {AuthenticationService} from '../authentication/authentication.service';

@Injectable({
    providedIn: 'root'
})
export class HttpTokenInterceptorService {
    authorizationDetails: any;

    constructor(private router: Router,
               private Authentication: AuthenticationService) {
    }

    /** We have implemented this interceptor to by pass our all request with
     * authorization token but in this repository we are managing 3 different
     * source APIs (EKYC, TR Tradingo & Kambala Tradingo) so we are taking
     * authorization token for all that 3 sources as per below
     * integrated conditions */
    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if (!request.url.includes(environment.tradinGoUrl)
            && !request.url.includes(environment.tradingoKBUrl)
            && !request.url.includes(environment.tradingoAdminUrl) && !request.url.includes('KycStatus/ChangeStatusAuthorize') && !request.url.includes('auth/api/user/LogoutV1') && !request.url.includes('Client/ZeroBrokerageEntry') && !request.url.includes('PhysicalClients/BulkSendModificationCommunication') && !request.url.includes('PhysicalClients/DownloadSampleExcel')) {
            /** In first :: we are managing only for EKYC APIs, we are
             * checking that is base URL shouldn't includes TR & kambala
             * domain*/
            if (request.url == 'https://kycapi.swastika.co.in/token'
                || request.url == 'https://stagingekycapi.swastika.co.in/token' || (request.url.includes(environment.researchUrl))) {
                    
            } else if(request.url.includes('auth/api/token/GetAPIAccessKey') || request.url.includes('auth/api/login/GenerateOTP') || request.url.includes('auth/api/login/VerifyOTP') || request.url.includes('auth/api/Login/VerifyTOTP') || request.url.includes('auth/api/login/SetupMPIN') || request.url.includes('auth/api/login/VerifyMPIN') || request.url.includes('auth/api/user/LogoutV1') || request.url.includes('auth/api/Login/SetupTOTP')){
                request = request.clone({
                    setHeaders: {
                      'Content-Type': 'application/json',
                      AppId:'98',
                    }
                  });
            } else if(typeof(request.body)=='string' && !request.url.includes('token') && (request.body)){
                const userData = this.Authentication.getValue('userEmail', false) ///JSON.parse(localStorage.getItem('userEmail'));
                request = request.clone({
                  setHeaders: {
                    Authorization: `Bearer ${localStorage.getItem('Token')}`,
                    email: localStorage.getItem('userEmail') ? userData : '',
                    //@ts-ignore
                    AppId:98
                  }
                });
              }
              else if(request.url.includes(environment.newKYCAPI)){
                request = request.clone({
                  setHeaders: {
                    Authorization: `Bearer ${localStorage.getItem('jarvisToken')}`,
                  }
                });
              }
              else{
                const userData = this.Authentication.getValue('userEmail', false)
                request = request.clone({
                setHeaders: {
                    Authorization: `Bearer ${localStorage.getItem('Token')}`,
                    email: localStorage.getItem('userEmail') ? userData : '',
                }
              });
            } 

        } else if (request.url.includes(environment.tradingoKBUrl)) {
            /** If base URL include Kambala source then it will work
             * and get token for same */
            request = request.clone({
                setHeaders: {
                    'Authorization': `Bearer ${localStorage.getItem('Kambala_token')}`,
                }
            });
        } else if (request.url.includes(environment.tradinGoUrl)) {
            /** If base URL include TR tradingo source then it will work
             * and get token for same */
            request = request.clone({
                setHeaders: {
                    Authorization: 'Bearer ' + localStorage.getItem('tradinGo_token'), 
                    AppId: environment.tradinGoAppID,
                    version: '1'
                }
            });
        } else if (request.url.includes(environment.tradingoAdminUrl)) {
            /** If base URL include admin source then it will work
             * and get token for same */
            request = request.clone({
                setHeaders: {
                    'Authorization': `Bearer ${localStorage.getItem('Admin_token')}`
                }
            });
        } else if(request.url.includes('KycStatus/ChangeStatusAuthorize') || request.url.includes('Client/ZeroBrokerageEntry') || request.url.includes('auth/api/user/LogoutV1') || request.url.includes('PhysicalClients/DownloadSampleExcel') || request.url.includes('PhysicalClients/BulkSendModificationCommunication')){
            /** If base URL include New eKYC source then it will work
             * and get token for same */
            request = request.clone({
                setHeaders: {
                    'Authorization': `Bearer ${localStorage.getItem('jarvisToken')}`
                }
            });
            
        }
        return next.handle(request).pipe(tap(() => {
            },
            (err: any) => {
                if (err instanceof HttpErrorResponse) {
                    if (err.status == 401) {
                        /** If any source access token will expiry then
                         * it will redirected User on login */
                       localStorage.clear();
                        this.router.navigate(['ekyc/login']);
                    } else {
                        /** Else it will return true */
                        return;
                    }
                }
            }));
    }
}
