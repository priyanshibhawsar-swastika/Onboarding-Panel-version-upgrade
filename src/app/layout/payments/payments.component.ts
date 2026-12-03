import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { FormControl, FormGroup, Validators, FormBuilder, PatternValidator, ReactiveFormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { HttpClient } from "@angular/common/http";
import {ExcelService} from './service/excel.service';

import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';

@Component({
    selector: 'app-payments',
    templateUrl: './payments.component.html',
    styleUrls: ['./payments.component.scss'],
    standalone: false
})

export class PaymentsComponent implements OnInit {
  type: any;
  isActive: string;
  typeData: any;
  typeName: string;
  AllData: any;
  TransactionTypeId: number
  transactionTypeId: any;
  trnxID: any;
  searchData: any;
  searchKey: any
  searchOpen: boolean = false;
  fromDate: any;
  toDate: any;
  searchlength: number = 0;
  nosearchdata: boolean = true;
  noTrnxData: boolean = true
  p: number;
  date: string
  today: Date;
  toDaydate: string;
  monthFDate: Date;
  monthFirst: string;
  downloadData: any[];
  searchtext: any;
  file: any;
  FilePath :string;
  byDateData: any[];
  searchDateData: boolean;
  year: number;
  fromYear: number;
  fromMonth: number;
  filterForm: FormGroup;
  toYear: number;
  toMonth: number;
  currentDate: number;
 
  
  constructor(
    private http: HttpClient,
    private cd: ChangeDetectorRef,
    private formBuilder: FormBuilder,
    private excelService:ExcelService,
    private router: Router,
    private Authentication: AuthenticationService
  ) {
    
   }
  ngOnInit() {
    
    

    // current dat date
    this.today = new Date(); 
    this.toDaydate = this.today.getFullYear()+'-'+(this.today.getMonth()+1)+'-'+this.today.getDate();
    console.log('today date',this.toDaydate);

    this.toYear = this.today.getFullYear();
    this.toMonth = this.today.getMonth()+1;
    this.currentDate = this.today.getDate()

    this.monthFDate = new Date();
    this.monthFirst = this.monthFDate.getFullYear()+'-'+(this.monthFDate.getMonth()+1)+'-'+"01";


    this.fromDate = this.monthFirst
    this.toDate = this.toDaydate


    this.fromYear = this.monthFDate.getFullYear()
    this.fromMonth = this.monthFDate.getMonth()+1

    this.filterForm = this.formBuilder.group({
    
      // fromDate: [this.monthFirst],
      // toDate: [this.toDaydate],
  
      
  
      DD:['01'],
      MM:[this.fromMonth],
      YY:[this.fromYear],
      toDD:[this.currentDate],
      toMM:[this.toMonth],
      toYY:[this.toYear],
  
  
    })
    

    // this.fromDate = this.filterForm.value.MM + '/' + this.filterForm.value.DD + '/' + this.filterForm.value.YY;
    // this.toDate = this.filterForm.value.toMM + '/' + this.filterForm.value.toDD + '/' + this.filterForm.value.toYY;
    this.transactionType();
    this.getAllTrnx(1); 
  }
  get r() { return this.filterForm.controls; }
  

  // filterForm = new FormGroup({
  //   fromDate: new FormControl(''),
  //   toDate: new FormControl(''),
  // });


  keyPress(event: any,type) {
    
    const pattern = /^([0-9])$/;
    console.log(event)
  
    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }      
  } 

  keytab(event, maxLength){
    
    let nextInput = event.srcElement.nextElementSibling; // get the sibling element

    var target = event.target || event.srcElement;
    console.log(target.value.length)
    var maxl = target.maxLength;
    console.log(maxl); // prints undefined

    if(nextInput == null || maxl > target.value.length)  // check the maxLength from here
        return;
    else
        nextInput.focus();   // focus if not null
}

  search(searchKey) {
      
    this.searchDateData = false
    this.searchtext = searchKey                                                                                                                                                            
    console.log(searchKey);
    console.log(searchKey == '')
    
    if (searchKey.length == 0 || searchKey == '') {
      this.nosearchdata = true
      this.searchlength = 0;
      this.cd.detectChanges();

    }
             
    else {
      
      this.searchlength = 1;
      
      // this.ngxLoader.start();
      const paramdata = {
         "SearchText": searchKey ,
         "FromDate":'',
          "ToDate" :'',
          "TransactionTypeId" : this.trnxID,
        };
        let urlData = environment.APIBaseUrl + "api/PaymentGateway/SearchPaymentRecord";
      this.http.post(urlData, this.Authentication.setRequestParam(paramdata), this.Authentication.getheader())
        .subscribe(
          (val: any) => {
            this.searchData = val.data
            this.nosearchdata = false

            if (this.searchData == 0) {
              this.nosearchdata = true
            }

            // this.ngxLoader.stop();
            console.log(this.searchData)
          },
          error => {
            console.log(error)
          }
        )
      
      console.log("search Data", this.searchData);
    };
  }


  transactionType() {
    
    
    // const param = { "TransactionTypeId": '1'};
    this.http.post(environment.APIBaseUrl + "api/PaymentGateway/BindTransactionTypeMaster", this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.typeData = val.data;
          this.transactionTypeId = val.data.TransactionTypeId
        },
        error => {
          console.log(error)
        }
      )
    
    console.log("TypeDta",this.typeData);
  };

  getAllTrnx(trnxID) {
    
    this.searchDateData = false;
    this.searchtext = '';
    this.trnxID = trnxID
    this.AllData = [];
    const paramdata = {
      "FromDate":this.fromDate,
      "ToDate" :this.toDate,
      "TransactionTypeId": trnxID,
    }
    let urlData = environment.APIBaseUrl + "api/PaymentGateway/GetAllPaymentRecord";
    this.http.post(urlData, this.Authentication.setRequestParam(paramdata), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.AllData = val.data;
          this.p = 1;
          this.noTrnxData = false
          this.searchlength = 0
          if(this.AllData == 0){
            this.noTrnxData = true
          }
          
          
          console.log("All data",this.AllData);
        },
        
        error => {
          console.log(error)
        }
      )
  }


  filterDate() {
    
    this.byDateData = [];
    const paramdata = {
      "FromDate":this.filterForm.value.YY + '/' + this.filterForm.value.MM + '/' + this.filterForm.value.DD,
      "ToDate" :this.filterForm.value.toYY + '/' + this.filterForm.value.toMM + '/' + this.filterForm.value.toDD,
      "TransactionTypeId" : this.trnxID,
      "SearchText":""
    }
    let urlData = environment.APIBaseUrl + "api/PaymentGateway/SearchPaymentRecord";
    this.http.post(urlData, this.Authentication.setRequestParam(paramdata), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.byDateData = val.data;
          this.p = 1;
          this.searchDateData = true
          this.noTrnxData = false
          if(this.AllData == 0){
            this.noTrnxData = true
          }
          
          
          console.log("All data",this.AllData);
        },
        
        error => {
          console.log(error)
        }
      )
  }

  // exportAsXLSX():void {
  
  //   this.excelService.exportAsExcelFile(this.searchData,  'sample');
  // }

  downloadXLS() {
    
    
    this.downloadData = [];
    const paramdata = {
      "FromDate":this.filterForm.value.YY + '/' + this.filterForm.value.MM + '/' + this.filterForm.value.DD,
       "ToDate" :this.filterForm.value.toYY + '/' + this.filterForm.value.toMM + '/' + this.filterForm.value.toDD,
      "TransactionTypeId": this.trnxID,
      "SearchText": this.searchtext ,
    }
    let urlData = environment.APIBaseUrl + "api/PaymentGateway/GetExcelRecord";
    this.http.post(urlData, this.Authentication.setRequestParam(paramdata), this.Authentication.getheader())
      .subscribe(
        (val: any) => {
          this.downloadData = val.data;
          
          setTimeout(()=>{    //<<<---    using ()=> syntax
            this.file = val.data.FilePath
       }, 3000);
          
        },
        
        error => {
          console.log(error)
        }
      )
  }

  onLoggedout() {
    
    localStorage.clear();
    this.router.navigate(['ekyc/login']);
  }



}
