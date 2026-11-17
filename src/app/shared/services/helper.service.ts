import { EventEmitter, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HelperService {  
  maxMonth: string;
  maxDay: string;
  futureDate: string;
  minimumDate:string
  previous: string;
  constructor() { }
  // use for enable only 3 days date
   disabledFutureDate(){
    const dtToday = new Date();
    let month = dtToday.getMonth() + 1;
    let day = dtToday.getDate();
    let year = dtToday.getFullYear();
    if(month < 10){
      this.maxMonth = '0' + month.toString();
    } else {
      this.maxMonth = month.toString()
    }       
    if(day < 10){
      this.maxDay = '0' + day.toString();
    } else {
      this.maxDay = day.toString()
    }
    return this.futureDate = year + '-' + this.maxMonth + '-' +  this.maxDay; 
  }
  disableMidDate(){
    const currentYear = new Date();
    const lastDay = new Date(currentYear.getFullYear(), currentYear.getMonth(), 0);
    const firstday = currentYear.getDate()
    let day = currentYear.getDate() - 2;
    let month = currentYear.getMonth() + 1;
    let year = currentYear.getFullYear();
    if(firstday <= 2){
      month = currentYear.getMonth();
      day = lastDay.getDate() 
    }
    if(firstday <= 1){
      day = lastDay.getDate() - 1
    }
    if(month < 10){
      this.maxMonth = '0' + month.toString();
    } else {
      this.maxMonth = month.toString()
    }       
    if(day < 10){
      this.maxDay = '0' + day.toString();
    } else {
      this.maxDay = day.toString()
    }
    return this.minimumDate = year + '-' + this.maxMonth + '-' +  this.maxDay
  }
  // use for not allowed special charecter
  omitSpecialChar(event){
    var k;  
    k = event.charCode;
    return((k > 64 && k < 91) || (k > 94 && k < 123) || k == 8 || k == 32 || (k >= 44 && k <= 47) || (k >= 48 && k <= 57)); 
  }
}

