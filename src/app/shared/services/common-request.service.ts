import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { RequestEnumService } from './request-enum.service';
import { catchError } from 'rxjs/operators';
import { Subject, throwError } from 'rxjs';
import { NgxUiLoaderService } from 'ngx-ui-loader';
declare var require: any;

var AES256 = require('aes-everywhere');

@Injectable({
  providedIn: 'root'
})
export class CommonRequestService {
  userDetails: any;
  customerDetails: any = [];
  downloadedFile = new Subject();

  constructor(
    private router: Router,
    private http: HttpClient,
    private toast: ToastrService,
    private REQ: RequestEnumService,
    private ngxLoader: NgxUiLoaderService) {
    this.userDetails = this.decryptService('userDetail', true);
    this.customerDetails = this.decryptService('commonInfo', true);
  }

  //Implement for dencrypt local stroga data
  public decryptService(data, toJson) {
    try {

      const value = localStorage.getItem(data);
      const decryptValue = value ? AES256.decrypt(value, environment.aeskey) : value;
      return toJson ? JSON.parse(decryptValue) : decryptValue;
    } catch (e) {
      if (e.message == 'Error parsing salt' || e.message == 'Malformed UTF-8 data') {
        setTimeout(() => {
          this.router.navigate(['/']);
          localStorage.clear();
          console.clear
        }, 1000)
      }
    }
  }

  //Implement for encrypt local stroga data
  public encryptService(key, value) {
    value = typeof value === 'object' ? JSON.stringify(value) : value;
    let encrypt = AES256.encrypt(value, environment.aeskey);
    return localStorage.setItem(key, encrypt);

  }


  //Implement for encrypt data
  encryptRequest(data) {
    if (data != null) {
      const user = JSON.stringify(data);
      return AES256.encrypt(user, environment.encyKey);
    }
  }
  //Implement for encrypt data to send payload
  setRequestParam(data) {
    return data
    //return this.encryptRequest(data)

  }


  //Implement for encrypt jarvis param
  encryptJarvisRequest(data) {
    if (data != null) {
      const user = JSON.stringify(data);
      const encryptKey = environment.jarvisEncyKey;
      return AES256.encrypt(user, encryptKey);
    }
  }
  //Implement for encrypt data to send payload
  setJarvisParam(data) {
    return this.encryptJarvisRequest(data)
  }
  //Implement for dencrupt api response when only needed data
  getResponse(data): any {
    // const decryptValue = data ? AES256.decrypt(data, environment.encyKey) : data;
    // const respons = JSON.parse(decryptValue);
    // return respons.data
    return data.data

  }

  //Implement for dencrupt api response when only needed data
  getResponsDetail(data): any {
    // const decryptValue = data ? AES256.decrypt(data, environment.encyKey) : data;
    // return JSON.parse(decryptValue);
    return data

  }

  /**Implement common method to dencrypt error data */
  getErrorDetail(data): any {
    // const decryptValue = data ? AES256.decrypt(data, environment.encyKey) : data;
    // return JSON.parse(decryptValue);
    return data
  }

  /**Implement common method to save and get data */
  async setGetData(url, param) {
     param.sourceId = environment.sourceId
    try {
      let res = await this.http.post(url, this.setRequestParam(param)).toPromise();
       return url.includes(environment.newKYCAPI) ? this.getAPIResponse(res) : this.getResponse(res);
    } catch (error) {
      const errorMessage = this.getResponsDetail(error.error)
      url.includes('getAllKycRemarksByRemarkFieldId') ? '' : this.toast.error(errorMessage.message)
    }
  }

  getKycDocuments(path: any, from) {
    this.ngxLoader.start();
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    this.http.post(this.REQ.DOWNLOAD_FILE, this.setRequestParam({
      FileDownloadUri: path
    }), {
      headers: headers,
      responseType: 'blob',
    }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Download error:', error);
        return throwError(() => new Error('File download failed'));
      })
    ).subscribe(blob => {
      if (blob.type.split('/')[1] != 'pdf' && blob.type.split('/')[1] != 'x-zip-compressed') {
        const file = new File([blob], "downloaded-file.jpg", { type: blob.type });
        this.downloadedFile.next(file);
      } else {
        if (['MF', 'Auditor'].includes(from)) {
          // this.downloadedFile.next({file: base64, fileType: blob.type.split('/')[1]});
          const blobUrl = URL.createObjectURL(blob);
          this.downloadedFile.next({ file: blobUrl, fileType: blob.type.split('/')[1] });
        } else if (blob.type.split('/')[1] == 'x-zip-compressed') {
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = 'downloaded-file.zip';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
        } else {
          // Open in new tab              
          const blobUrl = URL.createObjectURL(blob);
          window.open(blobUrl, '_blank');
        }
      }
      this.ngxLoader.stop();
    },
      error => {
        this.ngxLoader.stop();
        this.toast.error('File download failed');
      });
  }

  downloadFile(blob) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `pdf`;
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  convertBlobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob); // Convert to Base64
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  }

  /** logout method */
  onLoggedout() {
    this.userDetails = this.decryptService('userDetail', true);
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + localStorage.getItem('jarvisToken'),
      })
    };
    const param = {
      employeeId: this.userDetails.employeeId ? parseInt(this.userDetails.employeeId) : null, //localStorage.getItem('employee_id')  
      apiAccessKey: this.decryptService('logoutKey', false), //localStorage.getItem('logoutKey'), //localStorage.getItem('api_accesskey').toString(),
      Medium: 'ONBOARDING',
      UserId: this.userDetails.userId,
      EmailAddress: this.userDetails.emailId,
      EkycToken: localStorage.getItem('Token'),
      deviceId: null
    };
    this.http.post(this.REQ.USER_LOGOUT, param).subscribe((val: any) => {
      this.userDetails = '';
      localStorage.clear();
      this.router.navigate(['ekyc/login']);
    },
    );
  }

  // Request Type List
  reqTypeList = [
    {
      "id": '',
      "name": "Select Request Type",
    },
    {
      "id": 0,
      "name": "All",
    },
    {
      "id": 10,
      "name": "Account closure",
    },
    {
      "id": 4,
      "name": "Address",
    },
    {
      "id": 6,
      "name": "Add Segment",
    },
    {
      "id": 7,
      "name": "Annual Income",
    },
    {
      "id": 3,
      "name": "Bank Details",
    },
    {
      "id": 8,
      "name": "Brokerage",
    },
    {
      "id": 12,
      "name": "DDPI",
    },
    {
      "id": 13,
      "name": "Exchange Opt-out",
    },
    {
      "id": 1,
      "name": "Email",
    },
    {
      "id": 11,
      "name": "Nominee",
    },
    {
      "id": 2,
      "name": "Mobile",
    },
    {
      "id": 9,
      "name": "MTF",
    },
    {
      "id": 5,
      "name": "Reactivate Dormant Account",
    }
  ]

  //Implement for dencrupt api response when only needed data
  getAPIResponse(data) {
    return data.result
  }

  getKycDocumentsNew(path: any, from, ekycId) {
    this.ngxLoader.start();
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    this.http.post(environment.newKYCAPI + this.REQ.DOWNLOAD_FILE_NEW, {
      fileName: path, eKYCId: ekycId, sourceId: 1
    },
      {
        headers: headers,
        responseType: 'blob',
      }
    ).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Download error:', error);
        return throwError(() => new Error('File download failed'));
      })
    ).subscribe(blob => {
      if (blob.type.split('/')[1] != 'pdf' && blob.type.split('/')[1] != 'x-zip-compressed') {
        const file = new File([blob], "downloaded-file.jpg", { type: blob.type });
        this.downloadedFile.next(file);
      } else {
        if (['MF', 'Auditor'].includes(from)) {
          const blobUrl = URL.createObjectURL(blob);
          this.downloadedFile.next({ file: blobUrl, fileType: blob.type.split('/')[1] });
        } else if (blob.type.split('/')[1] == 'x-zip-compressed') {
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = 'downloaded-file.zip';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
        } else {
          // Open in new tab              
          const blobUrl = URL.createObjectURL(blob);
          window.open(blobUrl, '_blank');
        }
      }
      this.ngxLoader.stop();
    },
      error => {
        this.ngxLoader.stop();
        this.toast.error('File download failed');
      });
  }
}
