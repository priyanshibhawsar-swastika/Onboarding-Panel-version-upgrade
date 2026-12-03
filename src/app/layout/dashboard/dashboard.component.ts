import { Component, OnInit,ViewChild, ElementRef} from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { FormControl, FormGroup } from '@angular/forms';
import { GlobalStageArrayService } from 'src/app/shared/services/globalservice';
import { ShowFormService } from './show-form.service';

import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { HelperService } from 'src/app/shared/services/helper.service';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { CustomService } from 'src/app/shared/services/custom.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent implements OnInit {
    @ViewChild('searchInput') searchInput!: ElementRef;
    public dashboardData = [];
    isDesc: boolean = false;
    column: string = 'CategoryName';
    direction: number;
    closeResult: string;
    name: String;
    branchName123 = [];
    RmName = [];
    transferLeadForm: FormGroup;
    userDetail: any = [];
    user;
    getData;
    layoutId;
    openLayoutForLoop: boolean = false;
    userDept;
    isActive;
    searchText;
    nosearchdata: boolean = true;
    searchlength: number = 0;
    openLayoutComponent: boolean = false;
    phone: boolean = false;
    f_name;
    l_name;
    mobile;
    boldekycId = 0;
    searchdata: any;
    statusId: number = 5;
    pageNumber: number = 1;
    pageSize: number = 25
    pageCount: any;
    pageCountArray: any = [];
    p: number = 1
    detailsLoader: boolean;
    detailsIndex: number;
    filter:boolean = false
    helpdeskSearchOpen: boolean = false;
    searchKey: any;
    searchValue:any;
    /** Status links for KYC */
    statusLinks = [
        {
            statusName:'In-Process',
            statusId: 2
        },
        {
            statusName:'Pending Authorization',
            statusId: 5
        },
        {
            statusName:'Rejected',
            statusId: 4
        },
        {
            statusName:'Review',
            statusId: 7
        },
        // {
        //     statusName:'Dispatched',
        //     statusId: 10
        // },
        {
            statusName:'Authorized',
            statusId: 6
        }
    ]

    constructor(
        private ShowFormService : ShowFormService,
        private http: HttpClient,
        private modalService: NgbModal,
        private globalArray: GlobalStageArrayService,
        private show: ShowFormService,
        private route: Router,        
        private ngxLoader: NgxUiLoaderService,
        public Helper:HelperService,
        private customeService: CustomService,
        private Authentication : AuthenticationService,
        public CRS:CommonRequestService,
        private REQ:RequestEnumService,
        private toaster: ToastrService,
        ) {
            this.ShowFormService.acceptLead.subscribe((res) => {
                if(res){
                    this.ngOnInit();
                }
            })
            this.ShowFormService.changeStatus.subscribe((res)=>{
                if(res){
                    this.OnStatusClick(5);
                }
            })
    }

    Form_Array: any[] = ["Contact Details", "PAN", "Basic", "Address",
        "Regulatory Info", "Segments",
        "Document Upload", "Brokerage", "Review", "In-person verification"
    ];
    ngOnInit() {
        this.searchText = '';
        /** Remove appId from localStorage at the start */
        localStorage.removeItem("appId");
    
        /** Decrypt user data and set to localStorage */
        this.user = this.CRS.decryptService('userDetail', true);
    
        /** Retrieve userDept from localStorage */
        this.userDept = this.user.userDept;
    
        /** Check if the user is from HelpDesk */
        if (this.userDept === 'HelpDesk') {
            this.getDashboardData("2");
        }
    
        /** Determine the appropriate dashboard statusId */
        const storedStatusId = localStorage.getItem("statusId");
        if (storedStatusId) {
            this.getDashboardData(storedStatusId);
            localStorage.removeItem("statusId"); /** Remove statusId after usage */
        } else {
            this.getDashboardData(this.statusId); /** Default to statusId if no stored value */
        }
    
        /** Initialize the form group */
        this.transferLeadForm = new FormGroup({
            rmName: new FormControl()
        });
    
        /** Event binding for topNav button toggle */
        this.setupTopNavToggle();
    }
    
    setupTopNavToggle() {
        /** Using Angular method to bind the class toggle instead of jQuery */
        const topNavButton = document.querySelector('.topNav_btn');
        const topNavSection = document.querySelector('.topNav_section');
    
        if (topNavButton && topNavSection) {
            topNavButton.addEventListener('click', () => {
                topNavSection.classList.toggle('openNav');
            });
        }
    }
    

    openForm_expand() {
        $(document).ready(function () {
            $(".expand_btn").click(function () {
                $(".expandContainer").toggleClass("contentExpand");
                $(".expand_btn i").toggleClass("fa-compress");
                $(".expand_btn i").toggleClass("fa-expand");
                $(".expand_btn").toggleClass("compress");
            });
        });
    }

    private normalizeDashboardItem(item: any): any {
        const customerName = item.customerName || [item.firstname, item.middlename, item.lastname].filter(Boolean).join(' ') || '';
        const nameParts = customerName.trim().split(/\s+/);
        const firstName = item.firstname || nameParts[0] || '';
        const lastName = item.lastname || nameParts.slice(1).join(' ') || '';

        return {
            ...item,
            firstname: firstName,
            middlename: item.middlename || '',
            lastname: lastName,
            customerName: customerName,
            eKycUpdatedat: item.eKycUpdatedat || item.updatedAt,
            RMName: item.RMName || item.rmName,
            RMmobile: item.RMmobile || item.mobile,
            BranchName: item.BranchName || item.companyName,
            FormType: item.FormType || item.formType,
            status: item.status || item.statusName || '',
            IsRead: item.IsRead !== undefined ? item.IsRead : true,
            KycPercentage: item.KycPercentage !== undefined ? item.KycPercentage : item.percentage,
            Initiator: item.Initiator || item.initiator || '',
            EmployeeCode: item.EmployeeCode || item.employeeCode || '',
            ekycApplicationId: item.ekycApplicationId || item.eKycApplicationId || item.customerId,
            eKycApplicationId: item.eKycApplicationId || item.ekycApplicationId || item.customerId,
            AccountType : item.accountType || null,
            fullName : item.firstname || '' + item.middlename || '' + item.lastname || ''
        };
    }

    private normalizeDashboardData(response: any): any[] {
        const payload = response && Array.isArray(response.result)
            ? response.result
            : response && Array.isArray(response.responseList)
                ? response.responseList
                : Array.isArray(response)
                    ? response
                    : [];

        return payload.map((item: any) => this.normalizeDashboardItem(item));
    }

    
    removeFillter() {
        this.searchValue = '';
        this.searchKey = '';
        this.pageNumber = 1;
        this.p = 1;
        this.searchlength ? this.getDashboardData(this.statusId) : '';
        this.filter = false;
    }

    openFilter(){
        this.searchValue = '';
        this.searchKey = 'Name';
        this.filter = true;
    }

    onSearchChange() {
        /** If the search value is empty, reset dashboard and trigger default data fetch */
        /** When search value is not empty, proceed with search */
        this.searchlength = 1;
        this.nosearchdata = false;
        this.pageNumber = 1;
        this.p = 1;
        this.ngxLoader.start();
          setTimeout(() => {
                this.searchInput.nativeElement.blur();
            });
        const payload = {
            "key":this.searchKey,
            "searchValue":this.searchValue,
            "UserId": this.user.userId,
            "statusId": 0,
            "pageNo": this.pageNumber,
            "pageSize": this.pageSize,
            "sortColumn":"",
            "sortOrder":"",
            "sourceId":1,
        };

        this.http.post(environment.newKYCAPI + this.REQ.SEARCH_CLIENT, this.CRS.setRequestParam(payload)).subscribe(
            (val: any) => {
                const response = val && val.result ? val : val && val.data ? val.data : val;
                this.dashboardData = this.normalizeDashboardData(response);

                /** If no results found, show no data and fetch default dashboard data */
                if (this.dashboardData.length === 0) {
                    this.nosearchdata = true;
                    this.dashboardData = [];
                    this.toaster.error('Data not fount');
                }
                this.ngxLoader.stop();
            },
            error => {
                this.ngxLoader.stop();
            }
        );
    
        this.openLayoutComponent = false;
    }
    

    getDashboardData(statusid) {
        this.statusId = statusid
        this.dashboardData = [];
        this.ngxLoader.start();
        this.layoutId = -1;        
        this.openLayoutComponent = false;
        this.isActive = statusid;
        this.searchlength = 0;

        const payload = {
            "key": "",
            "searchValue": '',
            "UserId": this.user.userId,
            "statusId": this.statusId,
            "pageNo": this.pageNumber,
            "pageSize": this.pageSize,
            "sortColumn":"",
            "sortOrder":"",
            "sourceId":1,
        };

        this.http.post(environment.newKYCAPI + this.REQ.SEARCH_CLIENT, this.CRS.setRequestParam(payload)).subscribe((val: any) => {
            const response = val && val.result ? val : val && val.data ? val.data : val;
            this.dashboardData = this.normalizeDashboardData(response);
            this.pageCount = response && response.Count && response.Count.RecordCnt
                ? response.Count.RecordCnt
                : response && response.pageCnt
                    ? response.pageCnt
                    : this.dashboardData.length || this.pageSize;
            this.p = this.pageNumber;
            this.pageCountArray = [];
            for (let i = 1; i < this.pageCount; i++) {
                this.pageCountArray.push(i)
            }
            this.ngxLoader.stop();
        },
        error => {
            this.ngxLoader.stop();
        })
    }

    getPagesizeData(pageSize) {
        this.pageSize = pageSize
        this.getDashboardData(this.statusId);
    }

    getPageNumData(pageNumber) {
        this.pageNumber = pageNumber;
        this.getDashboardData(this.statusId);
    }

    phoneNumber(firstname, mobile) {
        this.phone = true;
        this.f_name = firstname;
        this.mobile = mobile;
    }

    openForm(appId: any, i: number, status: any, data: any) {
        this.detailsLoader = true;
        this.detailsIndex = i;
        this.globalArray.resetStageArray();

        const localStorageKeys: string[] = [
            "leadDetail", "appId", "commonInfo", "aadhar", "aadhar_image", "address_detail",
            "dob", "income", "name", "pan", "segment_detail", "father_name", "mother_name",
            "gender", "pin", "political", "trading", "occupation", "plan", "segment", "pan_image",
            "bank_image", "photo_image", "docment_Inperson_Verification", "signature_image",
            "brokerage", "maritial"
        ];

        // Clear relevant localStorage keys
        localStorageKeys.forEach((key) => localStorage.removeItem(key));

        // Preserve existing behavior: read appId (may be null after removals)
        this.userDetail = JSON.parse(localStorage.getItem("appId"));

        // Emit and store form status
        localStorage.setItem("FormStatus", status);
        this.customeService.formStatus.emit(status);

        // Keep lead detail encrypted in storage
        this.CRS.encryptService('leadDetail', data);
        this.getData = [];

        const payload = { eKYCId: appId, sourceId: environment.sourceId };

        this.http.post(environment.newKYCAPI + this.REQ.GET_EKYC_REMARKS, payload)
            .subscribe(
                (val: any) => {
                    this.show.changeMessage("");
                    this.readEkyc(appId);
                    this.getData = this.CRS.getAPIResponse(val);
                    this.getData.eKycApplicationId =  this.getData.eKycId
                    this.CRS.encryptService('commonInfo',this.getData)
                    const rawNextStage = this.getData.kycUserNextStage;
                    const isWithinGuardianBlock = [14,15,16].includes(rawNextStage);
                    let KycUserNextStage = isWithinGuardianBlock ? 4 : rawNextStage;
                     for (let enb = 1; enb <= KycUserNextStage; enb++) {
                        this.globalArray.setStageArrayEnabled(enb, true);
                    }
                    for (let hd = 1; hd < KycUserNextStage; hd++) {
                        this.globalArray.setStageArrayHide(hd, true);
                    }

                    // Highlight sidebar stage
                    this.globalArray.setStageArrayHighlight(KycUserNextStage);

                    // Minor accounts route through 3 extra guardian stages (StageId 14/15/16) that sit
                    // outside the sequential 1..N numbering above, so that loop can never reach them -
                    // whether we're still mid-guardian-flow (rawNextStage is 14/15/16 itself) or already
                    // past it entirely (rawNextStage becomes a normal backend stage number like 5).
                    // Mark whichever guardian stages must already be complete as enabled + checked.
                    if ((data.AccountType || '').toUpperCase() === 'MINOR') {
                        const guardianStagesDone = isWithinGuardianBlock
                            ? [14, 15, 16].filter(id => id <= rawNextStage)
                            : (rawNextStage >= 5 ? [14, 15, 16] : []);
                        guardianStagesDone.forEach(id => {
                            this.globalArray.setStageArrayEnabled(id, true);
                            this.globalArray.setStageArrayHide(id, true);
                        });
                    }
                    this.layoutId = i;
                    if (this.layoutId == i) {
                        this.openLayoutForLoop = true;
                    }

                    // Handle rejected remarks and mark corresponding stages
                    const STAGE_REMARK_OVERRIDES = [
                        { stageId: 14, remarkFields: [81,86 ] }, // Guardian PAN 
                        { stageId: 16, remarkFields: [88, 93] }, // Guardian Address
                        { stageId: 7,  remarkFields: [99,100,101,102] },   // Document Upload
                        { stageId: 15,  remarkFields: [78,82,83,84,85] },   // guardian basic details            
                    ];
                    const resolveStageId = (item) => {
                        const override = STAGE_REMARK_OVERRIDES.find(g => g.remarkFields.includes(item.remark_field));
                        return override ? override.stageId : item.stage;
                    };
                    const map = new Map();
                    if (this.getData.rejectedRemarks != null) {
                        for (const item of this.getData.rejectedRemarks) {
                             if (item.isReject) {
                                const stageId = resolveStageId(item);
                                if (!map.has(stageId)) {
                                    map.set(stageId, true);
                                    this.globalArray.setStageArrayReject(stageId, item.isReject);
                                }
                            }
                        }
                    }

                    this.detailsLoader = false;
                    this.detailsIndex = 0;
                    this.openLayoutComponent = true;
                },
                (error) => {
                    this.detailsLoader = false;
                    this.detailsIndex = 0;
                }
            );
    }


 

    async readEkyc(appId) {
        try {

            const detail = await this.CRS.setGetData(environment.newKYCAPI + this.REQ.UPDATE_STATE_FORREADUNREAD, { eKYCId: appId });
            this.boldekycId = appId;
        }
        finally { }
    }

    removeStorage(appId) {
        /** List of localStorage keys to remove */
        const keysToRemove = [
            "appId", "aadhar", "aadhar_image", "address_detail", "dob", "income", "name", 
            "pan", "segment_detail", "father_name", "mother_name", "gender", "pin", 
            "political", "trading", "occupation", "plan", "segment", "pan_image", 
            "bank_image", "photo_image", "docment_Inperson_Verification", "signature_image", 
            "brokerage", "maritial"
        ];

        /** Remove each item from localStorage */
        keysToRemove.forEach(key => localStorage.removeItem(key));

        /** Reset component state */
        this.openLayoutComponent = false;
    }


    sort(property) {
        this.isDesc = !this.isDesc; //change the direction    
        this.column = property;
        this.direction = this.isDesc ? 1 : -1;

    };

    getRm(name: string) {
        // alert(name);
        const param = {
            "BranchName": name
          }
        this.http.post(this.REQ.GET_ALL_RMBYBRANCH, this.CRS.setRequestParam(param))
            .subscribe(
                (val: any) => {
                    this.RmName = this.CRS.getResponse(val);
                },
                error => {
                    
                }
            )
    }
    assign(name) { 
        alert(name);
    }
    open(content, type) {
        this.name = type;
        var i;
        this.modalService.open(content, {
            ariaLabelledBy: 'modal-basic-title',
            windowClass: 'dashboard-assign-modal'
        }).result.then((result) => {
            this.closeResult = `Closed with: ${result}`;
        }, (reason) => {
            this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
        });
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

    OnStatusClick(statusid) {
        localStorage.removeItem("statusid");
        this.isActive = statusid;
        if (statusid == 6) {
            localStorage.setItem("statusid", statusid);
        }
        this.getDashboardData(statusid);
    }

}