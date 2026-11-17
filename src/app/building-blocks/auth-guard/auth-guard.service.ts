import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService {

  constructor(
    private router: Router,
    private storageService: StorageService
  ) { }

  canActivate() {
    if (this.storageService.getValue('isLoggedin')) { 
      return true;
    }
    this.router.navigate(['']);
    
    return true;
  }

}
