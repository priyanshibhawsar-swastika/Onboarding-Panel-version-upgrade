import { ShowFormService } from './../show-form.service';
import { Component, OnInit } from '@angular/core';


@Component({
    selector: 'app-form-desc',
    templateUrl: './form-desc.component.html',
    styleUrls: ['./form-desc.component.scss'],
    standalone: false
})
export class FormDescComponent implements OnInit {
  message:string='PAN';
  constructor(private show: ShowFormService) {
        this.show.currentMessage.subscribe(
      message => this.message = message);
  }

  ngOnInit() {



  }

}
