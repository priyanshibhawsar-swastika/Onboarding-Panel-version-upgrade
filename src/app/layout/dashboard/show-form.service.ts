import { EventEmitter, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShowFormService {
  acceptLead = new EventEmitter<any>();
  changeStatus = new EventEmitter<any>();
  messageSource = new EventEmitter<any>();
  currentMessage = this.messageSource.asObservable();
  updateDepartMent = new EventEmitter<any>();
  constructor() { }
  changeMessage(message: string) {
    this.messageSource.next(message);
     
  }
}
