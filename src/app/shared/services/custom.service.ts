import {EventEmitter, Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomService {
  authorizationDetails = new EventEmitter<any>();
  panKra = new EventEmitter<any>();
  EkycAddress = new EventEmitter<any>();
  additionalDetails = new EventEmitter<any>();
  formStatus = new EventEmitter<any>();
  notificationAction = new Subject();
  constructor() { }
}
