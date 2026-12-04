import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
// import { SocketService } from './socket.service';
//const CHAT_URL = 'ws://183.182.86.91:8096/api/Remarks/GetRemarksForField';

export interface Message {

    "remark_field": string,
    "ekycApplicationId": string,
    "remarks": string,
    "remarkBy":number,
    "IsReject": boolean
}

@Injectable({
  providedIn: 'root'
})
export class RemarksService {

  public messages: Subject<Message>;

	constructor() {
	
	}
}
