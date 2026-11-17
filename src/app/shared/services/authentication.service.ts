import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

declare var require: any;
const AES256 = require('aes-everywhere');


@Injectable({
    providedIn: 'root'
})
export class AuthenticationService {

    constructor(private http: HttpClient, private router: Router) {
    }

    generateToken() {
        const userData = 'username=App1' + '&password=abcd@1234' + '&grant_type=password';
        const httpOptions = {
            headers: new HttpHeaders({
                'Content-Type': 'application/x-www-form-urlencoded'
            })
        };
        this.http.post(environment.tradinGoUrl + 'Token', userData, httpOptions)
            .subscribe(
                (val: any) => {
                    localStorage.setItem('tradinGo_token', val.access_token);
                },
                error => {
                }
            );
    }

    generateAdminToken() {
        this.http.post(environment.tradingoAdminUrl + 'Login/UserLogin', {
            'AccessKey': 'PTRAdmPnlUser',
            'AccessPassword': 'FCAE9C54-E38B-4835-AE15-09EEFA41A403'
        }).subscribe((response) => {
            localStorage.setItem('Admin_token', response['Result'].Data.AccessToken);
        });
    }

    generateKBToken() {
        this.http.post(environment.tradingoKBUrl + 'auth/Token/GetAPIAccessKey', {
            'AccessKey': AES256.encrypt('SWAS@AK6261#', environment.KBAESKEY),
            'AccessSecret': AES256.encrypt(environment.KBAccessSecret, environment.KBAESKEY),
            "GenerationSource": "WEB",
            "IPAddress": '192.168.0.200',
            "IMEINumber": "",
            "AppVersion": "",
            "DeviceId": 'Back Office Panel',
            "DeviceVersion": "",
            "BrowserName": 'Chrome',
            "WebUniqueId": 'Back Office Panel'
        }).subscribe(
            (url: any) => {
                localStorage.setItem('Kambala_token', url.Result.Data.AccessToken);
            },
            error => {
            }
        );
    }

    getHeader() {
        const httpOptions = {
            headers: new HttpHeaders({
                'Authorization': 'Bearer ' + localStorage.getItem('tradinGo_token'),
                'AppId': environment.tradinGoAppID,
                'version': '1'
            })
        };
        return httpOptions;
    }


    //for ekyc apis
    getheader() {
        // let userData = JSON.parse(localStorage.getItem('userEmail')) 
        let email = localStorage.getItem('userEmail') ? this.decryptService(localStorage.getItem('userEmail')) : ''
        const httpOptions = { 
            headers: new HttpHeaders({
                'Authorization': 'Bearer ' + localStorage.getItem('Token'),
                email: email,
                'Content-Type': 'application/json',
            })
        };
        return httpOptions;
    }    

    decryptService(data) {
        try {
            const decrypted = AES256.decrypt(data, environment.encyKey);
            return JSON.parse(decrypted);
        } catch (e) {
            if (e.message == 'Error parsing salt') {
                setTimeout(() => {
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
            const encrypt = AES256.encrypt(user, environment.tradinGoAESKey);
            return encrypt;
        }
    }

    isLoggedIn() {
        if (localStorage.getItem('isLoggedIn') == null) {
            return false;
        }
        return this.decryptService(localStorage.getItem('isLoggedIn'));
    }

    //Implement for encrypt data
    encryptRequest(data, key) {
        if (data != null) {
            const user = JSON.stringify(data);
            const encryptKey = key === 'KYC' ? environment.encyKey : environment.jarvisEncyKey;
            return  AES256.encrypt(user, encryptKey);
        }
    }
    //Implement for encrypt data to send payload
    setRequestParam(data, key) {
        return this.encryptRequest(data, key)
    }
    //Implement for api response
    getResponse(data): string {
        const decryptValue = data;
        return decryptValue;
    }

    public setValue(key, value): any {
        value = typeof value === 'object' ? JSON.stringify(value) : value;
        let encrypt = AES256.encrypt(value, environment.encyKey);

        return localStorage.setItem(key, encrypt);
    }

    public getValue(key, toJson): any {
        try {
            const value = localStorage.getItem(key);
            const decryptValue = value ? AES256.decrypt(value, environment.encyKey) : value;
            return toJson ? JSON.parse(decryptValue) : decryptValue;
        } catch (e) {
            if (e.message == 'Error parsing salt') {
                setTimeout(() => {
                    this.router.navigate(['/']);
                    localStorage.clear();
                }, 2000)
            }
        }
    }

    public removeValue(key: string): any {
        localStorage.removeItem(key);
    }

}
