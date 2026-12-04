import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../shared/services/authentication.service';
import * as moment from 'moment';
import { ExportCsvService } from '../../shared/services/export-csv.service';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';


declare var require: any;
const AES256 = require('aes-everywhere');
@Component({
    selector: 'app-backoffice',
    templateUrl: './backoffice.component.html',
    styleUrls: ['./backoffice.component.scss'],
    standalone: false
})
export class BackofficeComponent implements OnInit {
    baseURL = environment.jarvisBaseURL;
    fileToUpload: File = null;
    marginFileToUpload: File = null;
    holdingFileToUpload: File = null;
    positionFileToUpload: File = null;
    blockPayoutFileToUpload: File = null;
    debitFundFileToUpload: File = null;
    payoutFundFileToUpload: File = null;
    mfFundFileToUpload: File = null;
    offlineUploaderFileToUpload: File = null;
    fileTypeSelected = 'NSE';
    marginFileType = 'ELM';
    marginExchangeType = 'NFO';
    positionExchangeType = 'NFOPOSITION';
    filename = 'Please upload file';
    marginFileName = 'Please upload file';
    holdingFileName = 'Please upload file';
    positionFileName = 'Please upload file';
    blockPayoutFileName = 'Please upload file';
    debitFundFileName = 'Please upload file';
    payoutFundFileName = 'Please upload payout file';
    offlineUploaderFileName = 'Please upload file';
    mfFundFileName = 'Please upload file';
    hidebutton = true;
    fileselectedtype: string;
    fileType = [
        { name: 'NSE' },
        { name: 'BSE' },
        { name: 'NFO' },
        { name: 'BFO' },
        { name: 'MCX' },
        { name: 'NCDEX' },
        { name: 'CDS' },
        { name: 'BCD' },
        { name: 'NCOM' },
        { name: 'SLBM' },
    ];

    buttonVisible: boolean = true;
    remainingTime: number = 0;
    timerInterval: any;

    /** Initializing parameter of payout module */
    vendorType = 2;
    /** Setting up the default value of Vendor */
    payoutObj = {
        FromDate: moment(new Date()).format('YYYY-MM-DD'),
        ToDate: moment(new Date()).add(1, 'days').format('YYYY-MM-DD'),
        PageNumber: 1,
        PageSize: 100,
        loading: false
    };
    payoutPreferenceList = [];
    allPayouts = [];
    allSummary = [];
    allDebitFunds = [];
    isBodButton = false;
    loadingSummary = false;
    exportingCSV = false;
    debitFundObj = {
        clientId: '',
        FromDate: moment(new Date()).format('YYYY-MM-DD'),
        ToDate: moment(new Date()).add(1, 'days').format('YYYY-MM-DD'),
        PageNumber: 1,
        PageSize: 100,
        totalItem: 0,
        loading: false
    };
    userDetails: any;
    payoutFileType = 'Morning';
    mfFileType = 'SCHMSTRDET';
    offlineFileObj = {
        loading: false,
        Mobile_No: '',
        Email_Id: '',
        Client_Id: '',
        Client_Name: '',
        GRP1ACTIVE: 'Y',
        GRP2ACTIVE: 'Y',
        SUB_BRANCH_CODE: '',
        POA: '',
        SecurityKey: 'FBD29D02-7C90-4205-890C-57237BD24A16'
    };
    payoutLoader = false;
    loading: boolean = false;

    constructor(private toaster: ToastrService,
        public router: Router,
        private http: HttpClient,
        private ngxLoader: NgxUiLoaderService,
        private auth: AuthenticationService,
        public CRS: CommonRequestService,
        private REQ: RequestEnumService,
        private exportExcel: ExportCsvService) {
    }

    ngOnInit() {
        /** Generating token to access Kambala APIs */
        this.generateKBToken();
        /** Generating token to access Asdmin APIs */
        this.generateAdminToken();
        /** use for getting user detail */
        // const userData = JSON.parse(localStorage.getItem('userDetail'));
        //this.userDetails = this.auth.decryptService(userData);
        this.checkBODTime()

    }

    generateAdminToken() {
        this.http.post(environment.tradingoAdminUrl + 'Login/UserLogin', {
            'AccessKey': environment.adminAccessKey,
            'AccessPassword': environment.adminAccessPassword
        }).subscribe((response) => {
            localStorage.setItem('Admin_token', response['Result'].Data.AccessToken);
            this.getListOfDebitFund();
            this.getPayoutPreferences();
        });
    }


    generateKBToken() {
        this.http.post(environment.tradingoKBUrl + 'auth/Token/GetAPIAccessKey', {
            'AccessKey': AES256.encrypt('SWAS@AK6261#', environment.KBAESKEY),
            'AccessSecret': AES256.encrypt(environment.KBAccessSecret, environment.KBAESKEY),
            'GenerationSource': 'WEB',
            'IPAddress': '192.168.0.200',
            'IMEINumber': '',
            'AppVersion': '',
            'DeviceId': 'Back Office Panel',
            'DeviceVersion': '',
            'BrowserName': 'Chrome',
            'WebUniqueId': 'Back Office Panel'
        }).subscribe(
            (url: any) => {
                localStorage.setItem('Kambala_token', url.Result.Data.AccessToken);
                this.getSummaryKB();
            },
            error => {
            }
        );

    }


    selectionChange(event) {
        this.fileToUpload = null;
        this.hidebutton = true;
        this.filename = 'Please upload file';
    }

    /** Method to manage logout actions */

    onLoggedout() {
        const httpOptions = {
            headers: new HttpHeaders({
                'Authorization': 'Bearer ' + localStorage.getItem('jarvisToken'),
            })
        };
        const param = {
            employeeId: Number(this.userDetails.employeeId), //localStorage.getItem('employee_id')  
            apiAccessKey: this.getvalue('logoutKey', false), //localStorage.getItem('logoutKey'), //localStorage.getItem('api_accesskey').toString(),
            Medium: 'ONBOARDING',
            UserId: this.userDetails.userId,
            EmailAddress: this.userDetails.emailId,
            EkycToken: localStorage.getItem('Token'),
            deviceId: null
        };
        this.http.post(this.baseURL + 'auth/api/user/LogoutV1', this.encryptPayloadJarvis(param), httpOptions).subscribe((val: any) => {
            this.userDetails = '';
            localStorage.clear();
            //   if(item == 'resetPin'){
            //     localStorage.setItem('IsResetMPIN', 'true');
            //   } 
            this.router.navigate(['ekyc/login']);
        },
        );
    }

    getvalue(key, toJson) {
        try {
            const value = localStorage.getItem(key);
            const decryptValue = value ? AES256.decrypt(value, environment.encyKey) : value;
            return toJson ? JSON.parse(decryptValue) : decryptValue;
        } catch (e) {
            if (e.message == 'Error parsing salt') {
                setTimeout(() => {
                    this.router.navigate(['/']);
                    localStorage.clear();
                }, 2000)
            }
        }
    }

    encryptPayloadJarvis(data) {
        if (data != null) {
            const user = JSON.stringify(data);
            const encryptKey = environment.jarvisEncyKey;
            return AES256.encrypt(user, encryptKey);
        }
    }



    /** Method to change file type */
    changeType() {
        this.marginExchangeType = 'NFO';
        this.marginFileName = 'Please upload file';
    }

    /** API integration to upload MASTER file */
    handleFileInput(files: FileList) {
        this.fileselectedtype = files.item(0).name.split('.').pop();
        if (this.fileselectedtype == 'txt' || this.fileselectedtype == 'bcp' || this.fileselectedtype == 'TXT') {
            if ((files.item(0).name == 'security.txt' && this.fileTypeSelected == 'NSE') ||
                ((files.item(0).name == 'SCRIP.TXT' || files.item(0).name == 'SCRIP.txt') && this.fileTypeSelected == 'BSE') ||
                (files.item(0).name == 'contract.txt' && this.fileTypeSelected == 'NFO') ||
                (files.item(0).name == 'bfo_contract.txt' && this.fileTypeSelected == 'BFO') ||
                (files.item(0).name == 'MCXScrips.bcp' && this.fileTypeSelected == 'MCX') ||
                (files.item(0).name == 'ncdex_contract.txt' && this.fileTypeSelected == 'NCDEX') ||
                (files.item(0).name == 'cd_contract.txt' && this.fileTypeSelected == 'CDS') ||
                (files.item(0).name == 'bsecd_contract.txt' && this.fileTypeSelected == 'BCD') ||
                (files.item(0).name == 'NSLB_symbols.txt' && this.fileTypeSelected == 'SLBM') ||
                (files.item(0).name == 'co_contract.txt' && this.fileTypeSelected == 'NCOM')) {
                this.hidebutton = false;
                this.fileToUpload = files.item(0);
                this.filename = this.fileToUpload.name;
            } else {
                this.fileToUpload = null;
                this.hidebutton = true;
                this.filename = 'Please upload file';
                switch (this.fileTypeSelected) {
                    case 'NSE': {
                        alert('For NSE file name should be: security.txt');
                        break;
                    }
                    case 'BSE': {
                        alert('For BSE file name should be: SCRIP.TXT');
                        break;
                    }
                    case 'NFO': {
                        alert('For NFO file name should be: contract.txt');
                        break;
                    }
                    case 'BFO': {
                        alert('For BFO file name should be: bfo_contract.txt');
                        break;
                    }
                    case 'MCX': {
                        alert('For MCX file name should be: MCXScrips.bcp');
                        break;
                    }
                    case 'NCDEX': {
                        alert('For NCDEX file name should be: ncdex_contract.txt');
                        break;
                    }
                    case 'CDS': {
                        alert('For CDS file name should be: cd_contract.txt');
                        break;
                    }
                    case 'BCD': {
                        alert('For BCD file name should be: bsecd_contract.txt');
                        break;
                    }
                     case 'SLBM': {
                        alert('For SLBM file name should be: NSLB_symbols.txt');
                        break;
                    }
                    case 'NCOM': {
                        alert('For NCOM file name should be: co_contract.txt');
                        break;
                    }
                    default: {
                        break;
                    }
                }
            }
        } else {
            this.hidebutton = true;
            alert('please select required file type');
        }

    }

    /** For Kambala Vendor */
    uploadFileToActivityForKB() {
        this.ngxLoader.start();
        const endpoint = environment.tradingoKBUrl + 'itrl/ImportData/UploadFilesForScripSearch';
        const formData: FormData = new FormData();
        formData.append('file', this.fileToUpload, this.fileToUpload.name);
        formData.append('DocumentType', this.fileTypeSelected);
        this.http.post(endpoint, formData).subscribe(
            (val: any) => {
                this.ngxLoader.stop();
                if (val.Status == 'ERROR') {
                    this.toaster.error(val.ErrorMessage);
                } else {
                    /*this.toaster.success('FIle Uploaded Successfully');
                    this.selectionChange(event);*/
                    if(this.fileTypeSelected != 'SLBM'){
                        this.researchMasterFileupload();
                    }
                    else{
                        this.toaster.success('FIle Uploaded Successfully');
                    }
                }
            }, error => {
                this.ngxLoader.stop();
                if (error.error.Status == 'ERROR') {
                    this.toaster.error(error.error.ErrorMessage);
                }
            }
        );
    }

    /** Master file upload for research panel */
    researchMasterFileupload() {
        this.ngxLoader.start();
        const endpoint = environment.researchUrl + 'ImportData/UploadFilesForScripSearch';
        const formData: FormData = new FormData();
        formData.append('file', this.fileToUpload, this.fileToUpload.name);
        formData.append('DocumentType', this.fileTypeSelected);
        formData.append('SecurityKey', 'NiL@27Swasti#Api');
        this.http.post(endpoint, formData).subscribe((val: any) => {
            this.ngxLoader.stop();
            if (val.Status == 'ERROR') {
                this.toaster.error(val.ErrorMessage);
            } else {
                this.toaster.success('FIle Uploaded Successfully');
                this.selectionChange(event);
            }
        }, error => {
            this.ngxLoader.stop();
            if (error.error.Status == 'ERROR') {
                this.toaster.error(error.error.ErrorMessage);
            }
        });
    }

    /** API integration to upload SPAN MARGIN file */
    handleMarginFile(files: FileList) {
        this.fileselectedtype = files.item(0).name.split('.').pop();
        if (this.marginFileType === 'ELM' && this.fileselectedtype !== 'csv') {
            this.toaster.error('Only csv files are allowed with ELM');
            this.marginFileName = 'Please upload file';
        } else if (this.marginFileType === 'SPAN' && this.fileselectedtype !== 'spn') {
            this.toaster.error('Only spn files are allowed with SPAN');
            this.marginFileName = 'Please upload file';
        } else {
            this.marginFileToUpload = files.item(0);
            this.marginFileName = this.marginFileToUpload.name;
        }
    }

    uploadMarginFile() {
        this.ngxLoader.start();
        const endpoint = this.marginFileType === 'ELM' ? 'SpanMargin/UploadFileForELM' : 'SpanMargin/UploadFilesForSpan';
        const formData: FormData = new FormData();
        formData.append('file', this.marginFileToUpload, this.marginFileToUpload.name);
        formData.append('SecurityKey', 'NiL@27Swasti#Api');
        formData.append('Exchange', this.marginExchangeType);
        this.http.post(environment.researchUrl + endpoint, formData)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.toaster.success('FIle Uploaded Successfully');
                    this.selectionChange(event);
                    this.marginFileName = 'Please upload file';
                    this.marginFileType = 'ELM';
                    this.marginExchangeType = 'NFO';
                }, error => {
                    this.ngxLoader.stop();
                    this.toaster.error(error.error.responseException.validationErrors[0].message);
                }
            );
    }  /** For TR Vendor */

    /** API integration to upload HOLDINGS file */
    handleHoldingFile(files: FileList) {
        this.fileselectedtype = files.item(0).name.split('.').pop();
        if (this.fileselectedtype == 'txt' || this.fileselectedtype == 'TXT') {
            this.holdingFileToUpload = files.item(0);
            this.holdingFileName = this.holdingFileToUpload.name;
        } else {
            this.toaster.error('Only txt files are allowed');
        }
    }

    /* uploadHoldingFile() {
         this.ngxLoader.start();
         const formData: FormData = new FormData();
         formData.append('file', this.holdingFileToUpload, this.holdingFileToUpload.name);
         formData.append('DocumentType', 'Holdings');
         this.http.post(environment.tradinGoUrl + 'api/ImportData/UploadFilesForHoldings', formData)
             .subscribe(
                 (val: any) => {
                     this.ngxLoader.stop();
                     if (val.Status == 'ERROR') {
                         this.toaster.error(val.ErrorMessage);
                     } else {
                         this.toaster.success('FIle Uploaded Successfully');
                         this.holdingFileName = 'Please upload file';
                         this.selectionChange(event);
                     }
                 }, error => {
                     this.ngxLoader.stop();
                     if (error.error.Status == 'ERROR') {
                         this.toaster.error(error.error.ErrorMessage);
                     }
                 }
             );
     }  /!** For TR Vendor *!/*/

    /** API integration to upload POSITIONS file */
    handlePositionFile(files: FileList) {
        const positionExchangeType = files.item(0).name.split('.').pop();
        if (positionExchangeType == 'txt' || positionExchangeType == 'TXT') {
            this.positionFileToUpload = files.item(0);
            this.positionFileName = this.positionFileToUpload.name;
        } else {
            this.toaster.error('Only txt files are allowed');
        }
    }

    /*uploadPositionFile() {
        this.ngxLoader.start();
        const formData: FormData = new FormData();
        formData.append('DocumentType', this.positionExchangeType);
        formData.append('file', this.positionFileToUpload, this.positionFileToUpload.name);
        this.http.post(environment.tradinGoUrl + 'api/ImportData/UploadFilesForPosition', formData)
            .subscribe(
                (val: any) => {
                    if (val.Status == 'ERROR') {
                        this.toaster.error(val.ErrorMessage);
                    } else {
                        this.uploadPositionFileKB();
                        /!*this.toaster.success('FIle Uploaded Successfully');
                        this.holdingFileName = 'Please upload file';
                        this.selectionChange(event);*!/
                    }
                }, error => {
                    this.ngxLoader.stop();
                    if (error.error.Status == 'ERROR') {
                        this.toaster.error(error.error.ErrorMessage);
                    }
                }
            );
    }*/

    /** For TR Vendor */
    uploadPositionFileKB() {
        this.ngxLoader.start();
        const endpoint = environment.tradingoKBUrl + 'itrl/ImportData/UploadFilesForPosition';
        const formData: FormData = new FormData();
        formData.append('DocumentType', this.positionExchangeType);
        formData.append('file', this.positionFileToUpload, this.positionFileToUpload.name);
        this.http.post(endpoint, formData)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    if (val.Status === 'ERROR') {
                        this.toaster.error(val.ErrorMessage);
                    } else {
                        this.toaster.success('FIle Uploaded Successfully');
                        this.holdingFileName = 'Please upload file';
                        this.selectionChange(event);
                    }
                }, error => {
                    this.ngxLoader.stop();
                    if (error.error.Status === 'ERROR') {
                        this.toaster.error(error.error.ErrorMessage);
                    }
                }
            );
    }  /** For Kambala Vendor */

    /** API integration to upload block payout/fund file */
    handleBlockPayoutFile(files: FileList) {
        const positionExchangeType = files.item(0).name.split('.').pop();
        if (positionExchangeType === 'csv') {
            this.blockPayoutFileToUpload = files.item(0);
            this.blockPayoutFileName = this.blockPayoutFileToUpload.name;
        } else {
            this.toaster.error('Only CSV files are allowed');
        }
    }

    /** API integration to upload block payout/fund file */
    handleDebitFundFile(files: FileList) {
        const positionExchangeType = files.item(0).name.split('.').pop();
        if (positionExchangeType === 'csv') {
            this.debitFundFileToUpload = files.item(0);
            this.debitFundFileName = this.debitFundFileToUpload.name;
        } else {
            this.toaster.error('Only CSV files are allowed');
        }
    }

    uploadBlockPayoutFile() {
        this.ngxLoader.start();
        const formData: FormData = new FormData();
        formData.append('file', this.blockPayoutFileToUpload, this.blockPayoutFileToUpload.name);
        formData.append('DocumentType', 'BlockFunds');
        this.http.post(environment.tradingoKBUrl + 'itrl/ImportData/UploadFilesForBlockFunds', formData)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.toaster.success('FIle Uploaded Successfully');
                    this.blockPayoutFileName = 'Please upload file';
                    this.selectionChange(event);
                }, error => {
                    this.ngxLoader.stop();
                    this.toaster.error(error.error.ResponseException.ExceptionMessage);
                }
            );
    }

    debitFundPayoutFile() {
        this.ngxLoader.start();
        const fd: FormData = new FormData();
        fd.append('file', this.debitFundFileToUpload, this.debitFundFileToUpload.name);
        fd.append('DocumentType', 'DebitFunds');
        this.http.post(environment.tradingoAdminUrl + 'ImportData/UploadFilesForDebitFunds', fd)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.toaster.success('FIle Uploaded Successfully');
                    this.debitFundFileName = 'Please upload file';
                    this.selectionChange(event);
                }, error => {
                    this.ngxLoader.stop();
                    this.toaster.error(error.error.ResponseException.ExceptionMessage);
                }
            );
    }

    onDFDateRange() {
        const fromDate = moment(this.debitFundObj.FromDate).format('x');
        const toDate = moment(this.debitFundObj.ToDate).format('x');
        if (fromDate > toDate) {
            this.debitFundObj.FromDate = moment(new Date()).format('YYYY-MM-DD');
            this.debitFundObj.ToDate = moment(new Date()).add(1, 'days').format('YYYY-MM-DD');
            this.toaster.error('Start date range should be less than End date range.');
        }
        this.getListOfDebitFund();
    }

    getListOfDebitFund() {
        this.http.post(environment.tradingoAdminUrl + 'Internal/GetDebitFundCategoryChanges', {
            'Actid': this.debitFundObj.clientId,
            'FromDate': this.debitFundObj.FromDate,
            'ToDate': this.debitFundObj.ToDate
        }).subscribe(
            (response: any) => {
                this.allDebitFunds = response['Result'].Data;
                this.debitFundObj.totalItem = response['Result'].TotalRows;
            }, error => {
                this.allDebitFunds = [];
            }
        );
    }

    onTableDataChange(event: any) {
        this.debitFundObj.PageNumber = event;
        this.getListOfDebitFund();
    }

    /*onTableSizeChange(event: any): void {
        this.tableSize = event.target.value;
        this.page = 1;
        this.fetchPosts();
    }*/

    /** For Kambala Vendor */

    /*******************KAMBALA PAYOUT RELATED WORK STARTED FROM HERE*********************/

    /** API request to getting payout preferences list for Kambala  */
    getPayoutPreferences() {
        this.http.post(environment.tradingoAdminUrl + 'Internal/GetPayoutSettingsInfo', {}).subscribe((response) => {
            this.payoutPreferenceList = response['Result'].Data;
            const currentDate = new Date();
            const hour = currentDate.getHours();
            if (hour >= ((this.payoutPreferenceList[1].PayoutBlockStartTime) / 10)
                || hour <= ((this.payoutPreferenceList[1].PayoutBlockEndTime) / 10)) {
                this.isBodButton = true;
            }
        });
    }

    /** API to update list preferences one by one but now
     * we are allowing to update payout ON/OFF setting
     * from frontend */
    updatePayoutPreferences(pref) {
        pref.loading = true;
        this.http.post(environment.tradingoAdminUrl + 'Internal/UpdateAppSettingInfo', {
            SettingId: pref.SettingId,
            SettingKey: pref.SettingKey,
            PayoutBlockStartTime: pref.PayoutBlockStartTime,
            PayoutBlockEndTime: pref.PayoutBlockEndTime,
            PayoutAllowed: JSON.parse(pref.PayoutAllowed),
            UpdatedBy: 'Back Office Panel'
        }).subscribe((response) => {
            this.getPayoutPreferences();
            pref.loading = false;
        }, error => {
            pref.loading = false;
        });
    }

    /** API to get list of payouts as per selected date
     * by default it show current date data but we can also
     * filter data by date pickers */
    getPayoutList() {
        this.http.post(environment.tradingoAdminUrl + 'Internal/GetPayoutRequestInfo',
            this.payoutObj).subscribe((response) => {
                this.allPayouts = response['Result'].Data;
            });
    }

    /** API integration to push payout into back office */
    UpdateUnSubmittedPayOutIno() {
        this.payoutLoader = true;
        this.http.post(environment.tradingoAdminUrl + 'Internal/UpdateUnsubmittedPayOutIno', {}).subscribe((response) => {
            if (response['IsError']) {
                this.toaster.error(response['Message']);
                this.payoutLoader = false;
            } else {
                this.toaster.success(response['Message']);
                setTimeout(() => {
                    this.payoutLoader = false;
                }, 1000 * 60);
            }
        });
    }

    /** Getting list of file uploads summary for TR vendor */

    /*getSummary() {
        this.loadingSummary = true;
        const endpoint = environment.tradinGoUrl + 'api/ImportData/GetSummaryForAllUploadedFiles';
        this.http.post(endpoint, {}).subscribe((response) => {
            this.allSummary = this.decryptService(response['Data']);
            this.loadingSummary = false;
        });
    }*/

    /** Getting list of file uploads summary for Kambala vendor */
    getSummaryKB() {
        this.loadingSummary = true;
        const endpoint = environment.tradingoKBUrl + 'itrl/ImportData/GetSummaryForAllUploadedFiles';
        this.http.post(endpoint, {}).subscribe((response) => {
            this.allSummary = response['Result'].Data;
            this.loadingSummary = false;
        });
    }

    /** Made common method to managing tab change actions in TR */

    /*onTabChanged(event) {
        if (event.index) {
        } else {

        }
    }*/

    /** Made common method to managing tab change actions in Kambala */
    onTabChangedKB(event) {
        if (event.index) {
            this.getPayoutList();
        } else {
            this.getSummaryKB();
        }
    }

    /** Made common function to decrypt AES data */

    /*decryptService(data) {
        if (data != null) {
            const decrypted = AES256.decrypt(data, 'A0EE0E29-22DE-4A79-82E7-7A9808828C71');
            return JSON.parse(decrypted);
        }
    }*/

    /** Integrated API to export table list as an CSV file */
    exportAsCSV(): void {
        this.exportingCSV = true;
        this.http.post(environment.tradingoAdminUrl + 'Internal/GetPayoutRequestInfo',
            this.payoutObj).subscribe((response) => {
                this.exportExcel.exportAsExcelFile(response['Result'].Data, 'payout_list');
                this.exportingCSV = false;
            });
    }

    onDateRange() {
        const fromDate = moment(this.payoutObj.FromDate).format('x');
        const toDate = moment(this.payoutObj.ToDate).format('x');
        if (fromDate > toDate) {
            this.payoutObj.FromDate = moment(new Date()).format('YYYY-MM-DD');
            this.payoutObj.ToDate = moment(new Date()).add(1, 'days').format('YYYY-MM-DD');
            this.toaster.error('Start date range should be less than End date range.');
        }
        this.getPayoutList();
    }

    /** API integration to upload payout file uploader */
    handlePayoutFundFile(files: FileList) {
        const extensionType = files.item(0).name.split('.').pop();
        if (extensionType === 'csv') {
            this.payoutFundFileToUpload = files.item(0);
            this.payoutFundFileName = this.payoutFundFileToUpload.name;
        } else {
            this.toaster.error('Only CSV files are allowed');
        }
    }

    payoutFundPayoutFile() {
        this.ngxLoader.start();
        const fd: FormData = new FormData();
        fd.append('File', this.payoutFundFileToUpload, this.payoutFundFileToUpload.name);
        fd.append('DocumentType', this.payoutFileType);
        this.http.post(environment.tradingoAdminUrl + 'ImportData/UploadFilesForPayoutStatus', fd)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.toaster.success('FIle Uploaded Successfully');
                    this.payoutFundFileName = 'Please upload payout file';
                }, error => {
                    this.ngxLoader.stop();
                    this.toaster.error(error.error.ResponseException.ExceptionMessage);
                }
            );
    }

    /** API integration to upload MF file uploader */
    handleMFFundFile(files: FileList) {
        const extensionType = files.item(0).name.split('.').pop();
        if (extensionType === 'txt' || extensionType === 'TXT') {
            this.mfFundFileToUpload = files.item(0);
            this.mfFundFileName = this.mfFundFileToUpload.name;
        } else {
            this.toaster.error('Only TXT files are allowed');
        }
    }

    mFFundPayoutFile() {
        if (this.mfFileType === 'NAVDWLD') {
            this.mfUploader_1();
        } else {
            this.mfUploader_2();
        }
    }

    mfUploader_1() {
        this.ngxLoader.start();
        const fd: FormData = new FormData();
        fd.append('File', this.mfFundFileToUpload, this.mfFundFileToUpload.name);
        fd.append('DocType', this.mfFileType);
        this.http.post(environment.tradingoKBUrl + 'mf/ImportData/UploadNavMasterFiles', fd)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.toaster.success('FIle Uploaded Successfully');
                    this.mfFundFileName = 'Please upload file';
                }, error => {
                    this.ngxLoader.stop();
                    this.toaster.error(error.error.ResponseException.ExceptionMessage);
                }
            );
    }

    mfUploader_2() {
        this.ngxLoader.start();
        const fd: FormData = new FormData();
        fd.append('File', this.mfFundFileToUpload, this.mfFundFileToUpload.name);
        fd.append('DocType', this.mfFileType);
        this.http.post(environment.tradingoKBUrl + 'mf/ImportData/UploadSchemeMasterFiles', fd)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.toaster.success('FIle Uploaded Successfully');
                    this.mfFundFileName = 'Please upload file';
                }, error => {
                    this.ngxLoader.stop();
                    this.toaster.error(error.error.ResponseException.ExceptionMessage);
                }
            );
    }

    //check BOD button availablity
    checkBODTime() {
        const existingBodTime = localStorage.getItem('bodDateTime');
        const currentDateTime = new Date().toISOString();
        const current = new Date(currentDateTime);
        if (existingBodTime) {
            const bod = new Date(existingBodTime);
            const diffInMs = current.getTime() - bod.getTime();
            const diffInMinutes = diffInMs / (1000 * 60);
            if (diffInMinutes > 15) {
                this.buttonVisible = true;  // allow BOD again
            } else {
                this.startTimer(15 * 60 - Math.floor(diffInMs / 1000));
                this.buttonVisible = false;
            }
        } else {
            this.buttonVisible = true;
        }
    }

    //implement for add timer
    startTimer(seconds: number) {
        this.remainingTime = seconds;
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        this.timerInterval = setInterval(() => {
            this.remainingTime--;
            if (this.remainingTime <= 0) {
                clearInterval(this.timerInterval);
                this.buttonVisible = true;
            }
        }, 1000);
    }
    //implement for submit BOD
    async submitBOD() {
        const currentDateTime = new Date().toISOString();
        this.loading = true
        try {
            const detail = await this.CRS.setGetData(this.REQ.INSERT_UPDATE_BOD, {});
            if (detail.IsAdminBOD) {
                localStorage.setItem('bodDateTime', currentDateTime);
                this.toaster.success(detail.ResponseMessage);
                this.startTimer(15 * 60);
                this.buttonVisible = false;
            } else {
                this.toaster.error(detail.ResponseMessage);
            }
        } catch (error) {

        }
        finally {
            this.loading = false
        }
    }

    formatTime(seconds: number): string {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }


}
