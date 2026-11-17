import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {Observable} from 'rxjs';
import { Router } from '@angular/router';

declare var require: any;

var AES256 = require('aes-everywhere');

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(private http: HttpClient,private router: Router) {
  }

  generateToken() {
    const userData = 'username=SwastikaApp' + '&password=SIL@1992#' + '&grant_type=password';
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded',
      })
    };
    this.http.post(environment.APIBaseUrl + 'token', userData, httpOptions)
      .subscribe(
        (val: any) => {
          localStorage.setItem('Token', val.access_token);
        },
        error => {
        }
      );
  }

  

  getheader() {
    let userData = localStorage.getItem('userEmail');
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + localStorage.getItem('Token'),
        // email: localStorage.getItem('userEmail') ? this.decryptService(userData) : '',
        // 'Content-Type' : 'application/json',
      })
    };
    return httpOptions;
  }

  decryptService(data) {
    // if (data != null) {
    //   const decrypted = AES256.decrypt(data, environment.aeskey);
    //   return JSON.parse(decrypted);
    // }
    try{
      const decrypted = AES256.decrypt(data, environment.encyKey);
      return JSON.parse(decrypted);
   } catch(e) {
      if(e.message == 'Error parsing salt'){        
        setTimeout(()=>{
          this.router.navigate(['/']);
          localStorage.clear(); 
          console.clear
        }, 1000)      
      }
   }
  }

  

  encryptService(data) {
    if (data != null) {
      const user = JSON.stringify(data);
      const encrypt = AES256.encrypt(user, environment.encyKey);
      return encrypt;
    }
  }

  // isLoggedIn() {
  //   if (localStorage.getItem('isLoggedIn') == null) {
  //     return false;
  //   }
  //   return this.decryptService(localStorage.getItem('isLoggedIn'));
  // }

  
  //Implement for encrypt data
  encryptRequest(data) {
    if (data != null) {
      const user = JSON.stringify(data);
      return AES256.encrypt(user, environment.encyKey);
    }
  }
  //Implement for encrypt data to send payload
  setRequestParam(data) {
    return this.encryptRequest(data)

  }
  //Implement for api response
  getResponse(data): string {
    const decryptValue = data;
    return decryptValue;
  }

  //Implement for dencrypt localstorage
  getValue(data, toJson): any {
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
}
