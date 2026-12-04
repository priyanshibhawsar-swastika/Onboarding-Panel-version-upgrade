import { Component, OnInit } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { HttpClient } from "@angular/common/http";
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { ShowFormService } from '../show-form.service';
import { ModalService } from '../modal.service';
import { RemarksService } from 'src/app/core/services/remarks.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';


@Component({
    selector: 'app-contact-details',
    templateUrl: './contact-details.component.html',
    styleUrls: ['./contact-details.component.scss', './../dashboard_form.css'],
    standalone: false
})
export class ContactDetailsComponent implements OnInit {
    private dashboardData = [];
    mobile_id_feild: string;
    email_id_feild: string;
    feild_id: string;
    display: boolean = false;
    submitted = false;
    newArray = [];
    user_details;
    constructor(private chatService: RemarksService,  private http: HttpClient, private modalService: NgbModal, private show: ShowFormService, private formBuilder: FormBuilder, private modalData: ModalService, private CRS:CommonRequestService,
        private REQ:RequestEnumService) {
        this.user_details = this.CRS.decryptService('userDetail', true);
    }
    contact: FormGroup;
    contact_details: any = [];
    remark: FormGroup;
    closeResult: string;
    modalType: string;
    remark_data: string;
    y: string[];
    x: string[];
    comments = [];
    dates = [];
    froms = [];
    singleArray = [];
    userType = '';
    user: any = [];
    remarks;
    name = '';
    userName;
    notify = [];
    myNewList = [];
    fireEkycId;
    rejectstatus: boolean;
    initiateNotify: boolean = false;
    ekycId;
    childData;
    remarksSend = '';
    ngOnInit() {
        this.mobile_id_feild = '8';
        this.email_id_feild = '7';
        this.contact_details = JSON.parse(localStorage.getItem("appId"));
        this.ekycId = this.contact_details.ekycApplicationId;
        this.user = this.CRS.decryptService('userDetail', true);
        
        this.userName = localStorage.getItem("userName");

        this.contact = this.formBuilder.group({
            mobile: [this.contact_details.mobile, [Validators.required]],
            email: [this.contact_details.email, [Validators.required, Validators.email]]
        });

        this.remark = this.formBuilder.group({
            remark_done: [''],
        });


        this.userType = localStorage.getItem("userDept");
    }
    sendMsg(remarks) {
        let messageRemark = {
            "remark_field": this.modalType,
            "ekycApplicationId": this.contact_details.ekycApplicationId,
            "remarks": remarks,
            "remarkBy": this.user.userId,
            "IsReject": this.rejectstatus
        };
        remarks = '';
        this.chatService.messages.next(messageRemark);
        remarks = '';
        this.remarksSend = '';
    }
    getData() {
        const param = {
            "ekycApplicationId" : this.contact_details.ekycApplicationId,
            "remark_fieldId" : this.feild_id
        };
        this.http.post(this.REQ.GET_ALLKYC_REMARKSBY_REMARKFIELDID, this.CRS.setRequestParam(param))
            .subscribe(
                (val: any) => {
                    const getData = this.CRS.getResponse(val)
                    if (getData == null) {
                        alert("No remark Found")
                    }
                    else {
                        let remarks: [] = getData;
                        remarks.forEach(element => {
                            this.remarks = element;
                            this.name = this.remarks.submittedBy;
                            let x = this.name.split(" ");
                            this.singleArray.push({
                                from: x[0],
                                remarks: this.remarks.remarks,
                                team: this.remarks.department_name
                            });

                        });
                    }
                },
                error => {
                    console.log(error)
                }
            )
    }
    open(content, type, reject_status) {
        this.rejectstatus = reject_status;
        this.singleArray = [];
        var i;
        this.modalType = type;
        this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

            this.closeResult = `Closed with: ${result}`;
        }, (reason) => {
            this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
        });

        const param = {
            "ekycApplicationId" : this.contact_details.ekycApplicationId,
            "remark_fieldId" : this.feild_id
        };
        this.http.post(this.REQ.GET_ALLKYC_REMARKSBY_REMARKFIELDID,this.CRS.setRequestParam(param))
            .subscribe(
                (val: any) => {
                    const getData = this.CRS.getResponse(val)
                    if (getData == null) {
                        alert("No remark Found")
                    }
                    else {
                        let remarks: [] = getData;
                        remarks.forEach(element => {
                            this.remarks = element;
                            this.name = this.remarks.submittedBy;
                            let x = this.name.split(" ");
                            this.singleArray.push({
                                from: x[0],
                                remarks: this.remarks.remarks,
                                team: this.remarks.department_name
                            });
                        });
                    }
                },
                error => {
                    console.log(error)
                }
            )
    }

    private getDismissReason(reason: any): string {
        if (reason === ModalDismissReasons.ESC) {
            return 'by pressing ESC';
        } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
            return 'by clicking on a backdrop';
        } else {
            return `with: ${reason}`;
        }
    }
    submitRemark(remark) {
        if (this.remark.value.remark_done == "") {
        }
        else {
            const message123 = {
                "remark_field": this.modalType,
                "ekycApplicationId": this.contact_details.ekycApplicationId,
                "remarks": this.remark.value.remark_done,
                "remarkBy": this.user.userId,
                "IsReject": this.rejectstatus
            };
            const dbFire = {
                "remarkField": this.modalType,
                "ekycApplicationId": this.contact_details.ekycApplicationId,
            };
            this.modalData.changeMessage(message123);
            // this.modalData.sentToFirebase(dbFire);
            this.remark.reset();
        }


    }
    get f() { return this.contact.controls; }



    omitSpecialChar(event){
        var k;  
        k = event.charCode;
        return((k > 64 && k < 91) || (k > 96 && k < 123) || k == 8 || k == 32 || (k >= 48 && k <= 57)); 
    }
}
