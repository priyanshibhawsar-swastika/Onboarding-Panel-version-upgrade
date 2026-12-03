import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { ModalService } from '../modal.service';
import { HttpClient } from "@angular/common/http";
import { ChangeDetectorRef } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { CommonRemarkService } from 'src/app/shared/services/common-remark.service';
import { MarkedService } from '../marked.service';
import { GlobalStageArrayService } from 'src/app/shared/services/globalservice';
import { ToastrService } from 'ngx-toastr';
import { HelperService } from 'src/app/shared/services/helper.service';
@Component({
    selector: 'app-remark',
    templateUrl: './remark.component.html',
    styleUrls: ['./remark.component.scss', './../dashboard_form.css'],
    standalone: false
})

export class RemarkComponent implements OnInit {
    @ViewChild('remarkModal', { static: false }) modalRef!: ElementRef;
    remarksDetails: any = [];
    modal: any;
    commonLeadInfo: any = null;
    remarkList: Array<{
        from: string;
        remarks: string;
        team: string;
        remarkid?: number;
        remark_date?: string;
        isOwn?: boolean;
    }> = [];
    latestRemark: any;
    userDetails: any = null;
    userName = '';
    remarksSend = '';
    remarkSendLoading = false;



    constructor(
        private cd: ChangeDetectorRef,
        private modalService: NgbModal,
        private modalData: ModalService,
        private http: HttpClient,
        private CRS:CommonRequestService,
        private remarkService:CommonRemarkService,
        private REQ:RequestEnumService,
        private mark: MarkedService,
        private globalArray: GlobalStageArrayService,
        private toaster: ToastrService,
        public Helper: HelperService,
    ) {

    }

    ngOnInit() {
        this.userDetails = this.CRS.decryptService('userDetail', true);
        this.userName = this.getNormalizedName(this.userDetails && this.userDetails.userName ? this.userDetails.userName : localStorage.getItem('userName'));
    }

    async open(remarkDetails: any) {
        this.commonLeadInfo = this.CRS.decryptService('commonInfo', true);
        this.userDetails = this.CRS.decryptService('userDetail', true);
        this.userName = this.getNormalizedName(this.userDetails && this.userDetails.userName
            ? this.userDetails.userName
            : localStorage.getItem('userName'));

        this.remarksDetails = remarkDetails;
        this.remarkList = [];

        //@ts-ignore
        this.modal = new window.bootstrap.Modal(this.modalRef.nativeElement);
        this.modal.show();
        this.cd.detectChanges();

        try {
            const remarkResponse = await this.remarkService.showRemark(
                remarkDetails.fieldId,
                this.commonLeadInfo.eKycId
            );

            const remarkData = Array.isArray(remarkResponse)
                ? remarkResponse
                : (remarkResponse && remarkResponse.data ? remarkResponse.data : remarkResponse);

            if (remarkData && Array.isArray(remarkData) && remarkData.length) {
                const latestRemark = remarkData;

                if (latestRemark[0] && latestRemark[0].remarkid) {
                    await this.remarkService.checkRemarkStatus(latestRemark[0].remarkid);
                }

                const preparedRemarks = remarkData.map((element: any) => {
                    const submittedBy = this.getNormalizedName(element.submittedBy || element.submitted_by || 'User');

                    return {
                        from: submittedBy,
                        remarks: element.remarks,
                        team: element.department_name || element.team || 'KYC',
                        remarkid: element.remarkid,
                        remark_date: this.formatRemarkDate(element.remark_date)
                    };
                });

                this.remarkList = preparedRemarks.sort(
                    (a: any, b: any) => a.remarkid - b.remarkid
                );
                this.cd.detectChanges();
                if (this.modal) {
                    this.modal.handleUpdate();
                }
            } else {
                this.remarkList = [];
            }
        } catch (error) {
            console.error('Error fetching remarks:', error);
        }
    }

    async sendMsg(remarks: string | null | undefined) {
            const validRemark = remarks ? remarks.trim() : remarks;

            if (!validRemark) {
                this.toaster.error('Please enter a remark.');
                return;
            }

            this.remarkSendLoading = true;

            try {
                const res: any = await this.remarkService.saveKycRemarks(
                    Number(this.remarksDetails.fieldId),
                    this.commonLeadInfo.eKycId,
                    validRemark,
                    this.userDetails.userId,
                    this.remarksDetails.isReject
                );

                this.remarkList = [
                    ...this.remarkList,
                    {
                        from: this.userDetails.userName || this.userName || 'You',
                        remarks: validRemark,
                        team: 'KYC',
                        remark_date: this.formatRemarkDate(res.remark_date),
                        isOwn: true
                    }
                ];

                this.remarksSend = '';
                this.remarkSendLoading = false;
                this.cd.detectChanges();
                if (this.remarksDetails.isReject) {
                    this.remarkService.getRemarks();
                }

            } catch (error) {
                // this.toaster.error(
                //     error.message || 'Unable to send remark.'
                // );
            } finally {
                this.remarkSendLoading = false;
            }
        }

      omitSpecialChar(event: KeyboardEvent): boolean {
        const key = event.key;
        const allowedKeys = /^[a-zA-Z0-9 ]$/; // Alphanumeric and space
      
        return allowedKeys.test(key) || key === 'Backspace';
      }

      private getNormalizedName(value: any): string {
        return (value || '').toString().trim().replace(/\s+/g, ' ').toLowerCase();
      }

      private formatRemarkDate(value: any): string {
        if (!value) {
            return '';
        }

        const date = value.toString();
        return date.replace(
            /(^|[\sT])(\d{1,2}):(\d{2})(:\d{2})?\s*(AM|PM)\b/i,
            (_match: string, separator: string, hour: string, minute: string, seconds: string, period: string) => {
                let hour24 = Number(hour) % 12;
                if (period.toUpperCase() === 'PM') {
                    hour24 += 12;
                }

                return separator + ('0' + hour24).slice(-2) + ':' + minute + (seconds || '');
            }
        );
      }

      isOutgoingMessage(message: { from: string; isOwn?: boolean }): boolean {
        return message.isOwn === true || this.getNormalizedName(message.from) === this.userName;
      }
    
}
