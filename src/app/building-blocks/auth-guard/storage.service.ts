import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  setValue(key, value){
    return localStorage.setItem(key, JSON.stringify(value));
  }

  getValue(key){
    return JSON.parse(localStorage.getItem(key));
  }

  removeValue(key){
    localStorage.removeItem(key);
  }

  removeAll(){
    localStorage.clear();
  }

}
