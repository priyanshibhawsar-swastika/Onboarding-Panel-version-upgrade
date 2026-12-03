import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';

@Component({
    selector: 'app-pan-status',
    templateUrl: './pan-status.component.html',
    styleUrls: ['./pan-status.component.css'],
    standalone: false
})
export class PanStatusComponent implements OnInit {
  constructor(private FB:FormBuilder,public Helper:HelperService,private datePipe: DatePipe,
      private CRS: CommonRequestService,
      private REQ: RequestEnumService, private toastr: ToastrService) { }

  panForm:FormGroup;
  loading: boolean = false;
  panStatusDetail: any;

  ngOnInit(): void {

  this.panForm = this.FB.group({
    pan: ['',
      [
        Validators.required,
        Validators.pattern(
          "^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$"
        ),
      ],
    ],
    indentityName: ['',Validators.required],
    dob: ['',Validators.required],
  })
  }

  get PF(){return this.panForm.controls;}

  async getPANStatus() {
    this.loading = true;
    const param = {
      panNumber:this.panForm.value.pan.toUpperCase(),
      dob:this.datePipe.transform(this.panForm.value.dob, 'dd/MM/yyyy'),
      CustomerName:this.panForm.value.indentityName,
      Securitykey:"InQuIr@Y#"
    }
    try {
      // Await the saveData function to complete
      const detail = await this.CRS.setGetData(this.REQ.PAN_INQUIRY_API, param);

        this.panStatusDetail = detail

    } catch (error) {

    }
    finally{
      this.loading = false
      this.panForm.reset()
    }
  }

}
