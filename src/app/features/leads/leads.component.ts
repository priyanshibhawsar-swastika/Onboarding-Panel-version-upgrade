import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {UnassignedEKycDc} from 'src/app/shared/services/UnassignedEKyc';
import {ToastrService} from 'ngx-toastr';
import {ShowFormService} from '../dashboard/show-form.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CustomService } from 'src/app/shared/services/custom.service';

@Component({
    selector: 'app-leads',
    templateUrl: './leads.component.html',
    styleUrls: ['./leads.component.scss'],
    standalone: false
})
export class LeadsComponent implements OnInit {
    modificationReq: any;
    userDept;
    acceptLoader: boolean;
    NotificationCenterId: Number;
    loading: boolean = false;

    constructor(
        private ShowFormService: ShowFormService,
        private http: HttpClient,
        private toastr: ToastrService,
        private CRS:CommonRequestService,
        private REQ:RequestEnumService,
        private CS: CustomService
    ) {
         this.userDept = localStorage.getItem("userDept").trim();
        
    }


    unassignedEKycDcs: Array<UnassignedEKycDc> = [];

    initiateNotify = 'false';
    newArray = [];
    user;
   

    getNotification() {
        this.loading = true;
        const param = {userId: this.user.userId};
        if (this.user.emailId != 'bos@swastika.co.in') {
            this.http.post(this.REQ.GET_UNASSIGNED_EKYCS, this.CRS.setRequestParam(param))
                .subscribe(
                    (val: any) => {
                        this.loading = false;
                        this.unassignedEKycDcs = this.CRS.getResponse(val);
                    },
                    error => {
                        console.log(error);
                        this.loading = false;
                    }
                );
        }
    };

    ngOnInit() {
        this.user = this.CRS.decryptService('userDetail', true);
        this.user.userDept = this.userDept
        if (this.user.userDept == 'Modification' ||  this.user == 'Modification') {
            this.getModificationNotification();
        } else {
            this.getNotification();
        }

    }


    AcceptReject(Status: string, NotificationCenterId: Number) {
        this.NotificationCenterId = NotificationCenterId;

        this.acceptLoader = true;
        let IsAccepted = false;
        let IsRejected = false;
        let ShowMessage = '';
        if (Status == 'ACCEPT') {
            IsAccepted = true;
            ShowMessage = 'ekyc accepted successfully';
        } else {
            IsRejected = true;
            ShowMessage = 'ekyc rejected successfully';
        }
        const param = {
            'NotificationCenterId': NotificationCenterId,
            'UpdatedBy': this.user.userId,
            'IsAccepted': IsAccepted,
            'IsRejected': IsRejected
        };
        this.ShowFormService.acceptLead.emit(true);

        this.http.post(this.REQ.UPDATE_ACCEPT_REJECT_STATUSIN_NOTIFICATION, this.CRS.setRequestParam(param))
            .subscribe(
                (res: any) => {
                    const data = this.CRS.getResponsDetail(res);
                    if (data.status == 'success') {
                        if (data.data != 'Success') {
                            this.toastr.info(data.data, 'Info');
                        } else {
                            this.toastr.success(ShowMessage, 'Success!');
                        }
                        this.getNotification();
                        this.ShowFormService.acceptLead.emit(true);
                        // window.location.reload();
                    } else {
                        this.toastr.error('Some error occurred please try again.', 'Oops!');
                    }
                    this.acceptLoader = false;
                }, error => {
                    this.acceptLoader = false;
                    this.toastr.error('Some error occurred please try again.', 'Error!');
                }
            );
    }


    //Modification Notification
    getModificationNotification() {
        const param = {userId: this.user.userId};
        this.loading = true;
        this.http.post(this.REQ.GET_UNASSIGNED_REQUESTS, this.CRS.setRequestParam(param))
            .subscribe(
                (val: any) => {
                    this.loading = false;
                    this.modificationReq = this.CRS.getResponse(val);
                },
                error => {
                    console.log(error);
                    this.loading = false;
                }
            );
    };

    //////
    AcceptModifyReq(Status: string, NotificationId: Number) {

        const param = {
            'NotificationId': NotificationId,
            'UpdatedBy': this.user.userId,
        };
        this.http.post(this.REQ.UPDATE_ACCEPT_STATUSIN_NOTIFICATION, this.CRS.setRequestParam(param))
            .subscribe(
                (res: any) => {
                    const data = this.CRS.getResponsDetail(res);
                    if (data.status == 'success') {

                        this.toastr.success(data.data, 'Accepted');
                        this.getModificationNotification();
                        this.CS.notificationAction.next(true);

                    }

                }, error => {
                    console.log(error);
                    this.toastr.error('Some error occurred please try again.', 'Error!');
                }
            );
    }


    // Re-open View
    viewModify(NotificationId: Number) {

        const param = {
            'NotificationId': NotificationId,
            'UpdatedBy': this.user.userId,
        };
        this.http.post(this.REQ.ACCEPT_MODIFY_NOTIFICATION_FORVIEWCLICK, this.CRS.setRequestParam(param))
            .subscribe(
                (res: any) => {
                    const data = this.CRS.getResponsDetail(res);
                    if (data.status == 'success') {
                        this.toastr.success(data.data, 'View');
                        this.getModificationNotification();
                        this.CS.notificationAction.next(true);

                    } else {
                        this.toastr.error('Some error occurred please try again.', 'Oops!');
                    }
                }, error => {
                    console.log(error);
                    this.toastr.error('Some error occurred please try again.', 'Error!');
                }
            );
    }


}
