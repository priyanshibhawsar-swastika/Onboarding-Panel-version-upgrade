import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ToastrService } from 'ngx-toastr';
import { Router, NavigationEnd } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from 'src/app/building-blocks/authentication/authentication.service';
import { HelperService } from 'src/app/shared/services/helper.service';
import { DatePipe } from '@angular/common';
import { CommonRequestService } from 'src/app/shared/services/common-request.service';
import { RequestEnumService } from 'src/app/shared/services/request-enum.service';
import * as moment from 'moment';

declare var $: any;

@Component({
    selector: 'app-user-admin',
    templateUrl: './user-admin.component.html',
    styleUrls: ['./user-admin.component.scss'],
    standalone: false
})
export class UserAdminComponent implements OnInit {
    @Input() searchText;
    @Input() searchTextForkyc;
    @Output() searchModelChange: EventEmitter<any> = new EventEmitter();
    branchData;
    deleteuserbyadmin: boolean = false;
    addclientcodemodal: boolean = false;
    employeeData;
    openClientFeedbackPopup: boolean = false;
    editbranch: boolean = false;
    edituserinfo: boolean = false;
    employeeDataForEdit;
    addUser: boolean = false;
    resetPasswordForuser: boolean = false;
    editclientcodemodal: boolean = false;
    branch_name_edit: any;
    branch_name_edit_id: any;
    viewMode;
    userTypeMaster;
    departmentMaster;
    model: any = {};
    branch: any = {};
    addclientcode: any = {};
    model_edit: any = {};
    editclientcode: any = {};
    userId;
    branch_name;
    resetEmployee;
    reset;
    bindBranch;
    bindBranchName;
    bind_branch_edit;
    bind_branch_edit_id;
    bindBranch_id;
    branch_code_edit: any;
    isActive: any;
    ekycData: any = [];
    subViewMode: string;
    rmtransfer: boolean = false;
    branch_transfer;
    kyc_branch_transfer;
    rm_transfer;
    branchdetails: any[];
    rmdetails: any[];
    selectedbranch: any[];
    selectedkyc: any;
    kyctransfer: boolean = false;
    ekycBranchData: any;
    kyc_transfer;
    selecekyctedbranch: any[];
    kycdetails: any[];
    selectedekycforkyc: any;
    deletekyc: boolean = false;
    delete_reason;
    kycdata: any;
    currentstage: any;
    userDept: string;
    userdetail: any;
    activeuserbyadmin: boolean = false;
    clientcodedetails: any;
    clientcodedigit = ['3', '4', '5'];
    get canCreateClientCode(): boolean {
        const prefix = typeof this.addclientcode.prefix === 'string'
            ? this.addclientcode.prefix.trim()
            : '';
        const digit = String(this.addclientcode.digit || '');

        return prefix.length >= 2 && prefix.length <= 5 &&
            this.clientcodedigit.indexOf(digit) !== -1;
    }
    deletedata: any;
    deleteclientcodedata: boolean = false;
    editdataclientcode: any;
    editdataclientcodenewdata: any;
    prefix: any;
    prefixdata: any;
    searchdata: any = [];
    nosearchdata: boolean = true;
    searchlength: number = 0;
    viewRemark: boolean = false;
    viewremarks: any;
    searchTextForCompanyAdmin;
    clientCodeSearchOpen: boolean = false;
    branchSearchOpen: boolean = false;
    applicationSearchOpen: boolean = false;
    rbhApplicationSearchOpen: boolean = false;
    companyAdminSearchOpen: boolean = false;
    kraForm: FormGroup;
    modalKraPDF: boolean;
    kraUserData: any = [];
    kraPDFData: any = [];
    kraPDFUrl: any;
    futureDate: string;
    statusId: number = 5;
    pageNumber: number = 1;
    pageSize: number = 25;
    usersPage: number = 1;
    usersPageSize: number = 25;
    clientCodesPage: number = 1;
    clientCodesPageSize: number = 25;
    branchesPage: number = 1;
    branchesPageSize: number = 25;
    pageCount: any;
    pageCountArray: any = [];
    p: number = 1;
    tabActive: string;
    statusDataReport: any;
    searchToDateStatus: any;
    frmDateStatus: any;
    toDateStatus: any;
    searchFromDateStatus: any;
    searchReferralReport: any;
    referralDataReport: any;
    frmDateReferral: any;
    toDateReferral: any;
    searchFromReferralReport: any;
    searchToReferralReport: any;
    authorizeDataReport: any;
    frmDateAuthorize: any;
    toDateAuthorize: any;
    searchFromAuthorize: any;
    searchToAuthorize: any;
    modalAdharXml: boolean = false;
    uploaderResModal: boolean = false;
    aadharpdf: string;
    aadharForm: FormGroup;
    aadharxmlData: any = [];
    userDetails: any;
    seedingFile: any;
    uploadFile: File;
    uploadFileName: string;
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
        DpId:'',
        AccountType :''
    };
    offlineUploaderFileToUpload: File = null;
    offlineUploaderFileName = 'Please upload file';
    uploaderResponse:any = [];
    branchCOde: any;
    invalidPassword: boolean;
    passwordPolicy: string;
    currentPass: boolean = false;
    newPass: boolean = false;
    selectedLead: any = [];
    transferAllRMLead:boolean = false;
    KYCPersionList: any;
    transferForm: FormGroup;
    pricngDetails:any
    pricingForm: FormGroup;
    loading: boolean;
    communicationFile: any;

    constructor(private cd: ChangeDetectorRef, private http: HttpClient, private toaster: ToastrService,
        private router: Router, private ngxLoader: NgxUiLoaderService, private formBuilder: FormBuilder,
        private REQ: RequestEnumService,
        private Authentication: AuthenticationService, public Helper: HelperService, private datepipe: DatePipe, public CRS: CommonRequestService) {
    }

    ngOnInit() {
        this.futureDate = this.Helper.disabledFutureDate();
        this.userDetails = this.CRS.decryptService('userDetail', true);
        this.userDept = localStorage.getItem('userDept');

        if (this.userDept == 'CompanyAdmin') {
            this.viewMode = 'tab3';
            this.subViewMode = 'subtab2';
            this.getAllekycByCompanyId(5);
            this.getBindBranchDetail();
        } else {
            if (this.userDept != 'RBH') {
                this.viewMode = 'tab1';
                this.isActive = 2;
                this.getAllPrifix();
                this.getEmployeeDetail();
                this.getBindBranchDetail();
                this.getAllBranchList();
                this.getprefix();
                this.bindBranch_id;
                this.subViewMode = 'subtab2';

            } else {
                this.viewMode = 'tab3';
                this.subViewMode = 'subtab3';
                this.getAllekycbyRBH(4);
                // this.getAllekyc(4);
            }
            this.reportTab('statusReport');
        }

        // a-zA-Z0-9,_]*$
        this.kraForm = this.formBuilder.group({
            pan: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+(,[a-zA-Z0-9]+)*$')]],
            loading: [false]
        });

        this.aadharForm = this.formBuilder.group({
            pan: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+(,[a-zA-Z0-9]+)*$')]],
            loading: [false]
        });

        //lead transfer form
        this.transferForm =  this.formBuilder.group({
            transferFrom:['',Validators.required],
            transferTo:['',Validators.required]
        });

        //pricing form
        this.pricingForm = this.formBuilder.group({
            clientCode: ['', [Validators.required],],
            ammount: ['',[Validators.required,Validators.pattern(/^[0-9]+(\.[0-9]+)?$/)]],
        })

    }

    //price plan form control
    get PF(){return this.pricingForm.controls;}
    //implement for get all prifix list
    async getAllPrifix() {
        try {
            this.clientcodedetails = await this.CRS.setGetData(this.REQ.GET_ALLPREFIX_DETAILS, {})
        }
        catch { }
    }



    //Implement for search client
   async onSearchChange(searchValue: string) {
        this.p = 1;
        if (!searchValue || searchValue.trim().length === 0) {
            this.searchTextForkyc = '';
            this.nosearchdata = false;
            this.searchlength = 0;
            this.ekycData = [];

            this.cd.detectChanges();
            this.getKycData(this.statusId, 1, this.pageSize);
            return;
        }

        this.searchlength = 1;
        this.ngxLoader.start();
        const param = {
            'PanEmailMobClientid': searchValue.trim()
        };
        this.ekycData = [];
        try {
            const searchData = await this.CRS.setGetData(
                this.REQ.SEARCH_ALL_CLIENTFORWEB,
                param
            );

            this.ekycData = searchData || [];
            this.nosearchdata = this.ekycData.length === 0;

        } catch (error) {
            this.ngxLoader.stop();
        } finally {
            this.ngxLoader.stop();
            this.cd.detectChanges();
        }

    }

    //Implement for search rbh client
    async onSearchChangeforRbh(searchValue: string) {
        if (searchValue.length == 0 || searchValue == '') {
            this.getAllekycbyRBH(4);
        }
        else {
            this.ekycData = [];
            const param = {
                'PanEmailMobClientid': searchValue,
                'UserId': this.userDetails.userId
            };
            try{
                this.ekycData = await this.CRS.setGetData(this.REQ.SEARCH_ALLCLIENT_FORRBHWEB,param)
            }catch{}
        }
    }
    //Implement for get all prifix
    async getprefix() {
        try {
            this.prefixdata = await this.CRS.setGetData(this.REQ.GET_ALL_PREFIXFROMPREFIX_MASTER, {})
        } catch { }
    }

    //Implement for get branch list
    async getAllBranchList() {
        try {
            const branchList = await this.CRS.setGetData(this.REQ.GET_BRANCH_MASTER, { 'CompanyId': this.userDetails.CompanyId })
            if (branchList) {
                this.branchData = branchList;
            }
        }
        catch { }
    }

    //Implement for get all bind branch master
    async getBindBranchDetail() {
        try {
            this.bindBranch = await this.CRS.setGetData(this.REQ.BIND_BRANCH_MASTER, { 'CompanyId': this.userDetails.CompanyId })
        }
        catch { }
    }

    //implement for get user type
    async getUserType() {
        try {
            this.userTypeMaster = await this.CRS.setGetData(this.REQ.GET_USER_TYPEMASTER, {})
        } catch { }
    }

    //Implement for get user department
    async getDepartment() {
        try {
            this.departmentMaster = await this.CRS.setGetData(this.REQ.GET_DEPARTMENT_MASTER, { 'UserType': this.userDept })
        } catch { }
    }

    //Implement for get all user list
    async getEmployeeDetail() {
        this.ngxLoader.start();
        const param = { 'CompanyId': this.userDetails.CompanyId };
        try {
            const employeeList = await this.CRS.setGetData(this.REQ.GET_ALL_USER_DETAILS, param);
            if (employeeList) {
                this.ngxLoader.stop();
                this.employeeData = employeeList;
            }
        } catch {

        }
        finally { this.ngxLoader.stop(); }
    }

    openClientFeedback() {
        this.getBindBranchDetail();
        this.openClientFeedbackPopup = true;
        this.bindBranch_id = '';
        this.branch = {};
        this.branch.regionalBranch = null;
    }

    //implement for change branch name
    async changeBranchName() {
        const param = {
            'id': '0',
            'branch_name': this.branch.branchName,
            'RegionalBranchId': this.branch.regionalBranch,
            'BranchCode': this.branch.branchCode,
            'CompanyId': this.userDetails.CompanyId
        };
        try{
            const branchDetail = await this.CRS.setGetData(this.REQ.INSERT_UPDATE_BRANCH,param)
            if(branchDetail){
                if (branchDetail.message == 'Branch name already exists') {
                    this.toaster.error(branchDetail.message, 'Error!');
                }
                if (branchDetail.message == 'Branch name saved successfully') {
                    this.toaster.success(branchDetail.message, 'Success!');

                    this.getAllPrifix();
                    this.openClientFeedbackPopup = false;
                }
            }
        }catch{}
    }

    editBranch(branch) {
        this.editbranch = true;
        this.branch_name_edit = branch.branch_name;
        this.branch_name_edit_id = branch.id;
        this.branch_code_edit = branch.BranchCode;
        this.bind_branch_edit = branch.RegionalBranchName;
        this.bind_branch_edit_id = branch.RegionalBranchId;
    }

    transferToRmbyadmin(branch, stage) {
        this.selectedkyc = branch;
        this.currentstage = stage;

        this.rmtransfer = true;


    }

    //implement for transfer to RM
    async transferToKycByAdmin(branch, stage) {
        const param = {
            'CompanyId': this.userDetails.CompanyId,
        };
        if (this.userDept == 'CompanyAdmin') {
            try {
                const adminBranch = await this.CRS.setGetData(this.REQ.GET_ALLKYC_BRANCHBY_COMPANYID,param)
                if(adminBranch){
                    this.ekycBranchData = adminBranch;
                    this.currentstage = stage;
                    this.kyctransfer = true;
                }
            }catch {}
        } else {
            this.selectedekycforkyc = branch;
            try{
                const kycBranch = await this.CRS.setGetData(this.REQ.GET_ALL_KYC_BRANCH,{})
                if(kycBranch){
                    this.ekycBranchData = kycBranch;
                    this.currentstage = stage;
                    this.kyctransfer = true;
                }
            }catch {}
        }

    }
    //implement for edit branch name
    async editBranchName(branchname, regionalBranch, branch_code) {
        const param = {
            'id': this.branch_name_edit_id,
            'branch_name': branchname,
            'RegionalBranchId': regionalBranch,
            'CompanyId': this.userDetails.CompanyId,
            'BranchCode': branch_code
        };
        try {
            const detail = await this.CRS.setGetData(this.REQ.INSERT_UPDATE_BRANCH, param)
            if (detail) {
                if (detail.message == 'Branch name already exists') {
                    this.toaster.error(detail.message, 'Error!');
                }
                if (detail.message == 'Branch name updated successfully') {
                    this.toaster.success(detail.message, 'Success!');

                    this.getAllPrifix();
                    this.editbranch = false;
                }
            }
        }
        catch { }
    }


    addNewCustomer() {
        this.addUser = true;
        this.model = {};
        this.model.autogenerated = true;
        this.getUserType();
        this.getDepartment();
    }

    /**Implement for Add employee */
    async onSubmit() {
        this.ngxLoader.start();
        this.branchData.forEach(element => {
            if (parseInt(element.id) == parseInt(this.model.branchid)) {
                this.branchCOde = element.BranchCode
            }
        });
        if (this.model.password != this.model.resetPassword) {
            this.reset = true;
        } else {
            let subBroker;
            if (this.model.dob) {
                this.model.dob = new Date(this.model.dob).toLocaleDateString('en-GB');
            }
            if (this.model.isSubBroker == 'true') {
                subBroker = true;

            }
            if (this.model.isSubBroker == 'false') {
                subBroker = false;

            }

            const param = {
                'userId': 0,
                'firstname': this.model.firstName,
                'middlename': this.model.middleName,
                'lastname': this.model.lastName,
                'emailaddress': this.model.email,
                'mobile': this.model.mobile,
                'dob': this.model.dob,
                'usertypeid': 2,
                'password': this.model.password,
                'departmentId': parseInt(this.model.departmentid),
                'employeeCode': this.model.empcode,
                'branchid': parseInt(this.model.branchid),
                'BranchCode': this.branchCOde,
                'isSubBroker': subBroker,
                'PrefixId': this.model.prefix1,
                'IsAutoGenerated': this.model.autogenerated,
                'CompanyId': this.userDetails.CompanyId,
                'ReportTo': this.model.isSubBroker == 'true' ? parseInt(this.model.reportTo) : '',
            }
            try {
                const userDetail:any = await this.CRS.setGetData(this.REQ.INSERT_UPDATE_USERDETAILS,param);
                if (userDetail.IsSuccess) {
                    if (userDetail.Message == 'User already exists') {
                        this.toaster.error(userDetail.Message, 'Error!');
                    }
                    if (userDetail.Message == 'Usere saved successfully' || userDetail.Message == 'User saved successfully') {
                        this.getEmployeeDetail();
                        this.toaster.success('User Saved Successfully', 'Success!');
                        this.addUser = false;
                    }
                }
                else {
                    this.toaster.error(userDetail.message, 'Error!');
                }
            }catch(error) {
                console.error(error);
            }
            finally{
                this.ngxLoader.stop();
            }
    
        }

    }

    edituser(employee) {
        //console.log(this.datepipe.transform(employee.dob, 'MM/dd/yyyy'))
        let dob = employee.dob ? employee.dob.slice(3, 5) + '/' + employee.dob.slice(0, 2) + '/' + employee.dob.slice(6, 19) : '';
        this.edituserinfo = true;
        this.getUserType();
        this.getDepartment();
        this.employeeDataForEdit = employee;

        this.userId = this.employeeDataForEdit.userId;
        this.model_edit.firstName_edit = this.employeeDataForEdit.firstname;
        this.model_edit.middleName_edit = this.employeeDataForEdit.middlename;

        this.model_edit.lastName_edit = this.employeeDataForEdit.lastname;
        this.model_edit.email_edit = this.employeeDataForEdit.emailaddress;
        this.model_edit.mobile_edit = this.employeeDataForEdit.mobile;
        this.model_edit.dob_edit = dob;
        this.model_edit.userId_edit = this.employeeDataForEdit.usertypeid;
        this.model_edit.departmentId = this.employeeDataForEdit.departmentId;
        this.model_edit.empcode_edit = this.employeeDataForEdit.employeeCode;
        this.model_edit.branchid_edit = this.employeeDataForEdit.branchid;
        this.model_edit.isSubBroker_edit = this.employeeDataForEdit.isSubBroker;
        this.model_edit.prefix_edit = this.employeeDataForEdit.PrefixId;

        this.model_edit.autogenerated_edit = this.employeeDataForEdit.IsAutoGenerated;


        var momentObj = moment(this.model_edit.dob_edit, 'MM/DD/YYYY');
        this.model_edit.dob_edit = this.model_edit.dob_edit ? momentObj.format('YYYY-MM-DD') : '';
        this.model_edit.editReportTo = this.employeeDataForEdit.ReportTo


    }

    //Implement for get data by status
    async getAllekycByCompanyId(status) {
        this.ngxLoader.start();

        this.ekycData = [];
        const param = {
            'StatusId': status,
            'CompanyId': this.userDetails.CompanyId
        };
        try {
            const detail:any = await this.CRS.setGetData(this.REQ.GET_ALLAPPLICATION_DETAILSBYCOMPANYID,param)
            if(detail){
                this.ekycData = detail;
                this.pageSize = detail ? detail.length : 25;
            }
        }
        catch (error){
            console.log(error)
        }
        finally{this.ngxLoader.stop();}
    }

    //search all client
    async onSearchChangeforCompanyAdmin(searchValue: string) { 

        if (searchValue.length == 0 || searchValue == '') {
            this.getAllekycByCompanyId(5);
            this.searchlength = 0;
        }
        else {
            this.searchlength = 1;
            this.ekycData = [];
            const param = {
                'PanEmailMobClientid': searchValue,
                'CompanyId': this.userDetails.CompanyId
            };
            try {
                this.ekycData = await this.CRS.setGetData(this.REQ.SEARCH_ALLCLIENTFORWEB_BYCOMPANYID, param)
            }catch (error){console.log(error)}
        }
    }
    
    editclientcodemodaldata(data) {
        this.editdataclientcodenewdata = data;
        this.editclientcode.prefix = this.editdataclientcodenewdata.Prefix;

        this.editclientcodemodal = true;

    }
    //edit client prifix
    async editclientcodenow() {
        const param = {
            'PrefixId': this.editdataclientcodenewdata.PrefixId,
            'Prefix': this.editclientcode.prefix,
            'PrefixDigit': this.editdataclientcodenewdata.PrefixDigit,
            'UpdatedBy': this.userDetails.userId,

        };
        try{
            const clientPrifix = await this.CRS.setGetData(this.REQ.EDIT_CLIENT_CODEPREFIX,param)
            this.toaster.success('Client Code Updated Successfully');
            this.getAllPrifix();
            this.editclientcodemodal = false;
            
        }
        catch (error) {console.log(error)}
    }

    /**Implement for edit employee */
    async onedit() {
        let branchCOde = ''
        this.branchData.forEach(element => {
            if (parseInt(element.id) == parseInt(this.model_edit.branchid_edit)) {
                branchCOde = element.BranchCode
            }
        });
        let subBroker;
        if (this.model_edit.isSubBroker_edit == 'true') {
            subBroker = true;

        }
        if (this.model_edit.isSubBroker_edit == 'false') {
            subBroker = false;

        }
        if (this.model_edit.dob_edit) {
            this.model_edit.dob_edit = new Date(this.model_edit.dob_edit).toLocaleDateString('en-GB');
        }
        this.ngxLoader.start();
        const param = {
            'userId': this.userId,
            'firstname': this.model_edit.firstName_edit,
            'middlename': this.model_edit.middleName_edit,
            'lastname': this.model_edit.lastName_edit,
            'emailaddress': this.model_edit.email_edit,
            'mobile': this.model_edit.mobile_edit,
            'dob': this.model_edit.dob_edit,
            'usertypeid': this.model_edit.userId_edit,
            'PrefixId': this.model_edit.prefix_edit,
            'IsAutoGenerated': this.model_edit.autogenerated_edit,
            'password': '',
            'departmentId': parseInt(this.model_edit.departmentId),
            'employeeCode': this.model_edit.empcode_edit,
            'branchid': parseInt(this.model_edit.branchid_edit),
            'isSubBroker': this.model_edit.isSubBroker_edit,
            'CompanyId': this.userDetails.CompanyId,
            'BranchCode': branchCOde,
            'ReportTo': this.model_edit.isSubBroker_edit == 'true' || this.model_edit.isSubBroker_edit == true ? parseInt(this.model_edit.editReportTo) : this.employeeDataForEdit.ReportTo,

        };
        try{
            const userDetail = await this.CRS.setGetData(this.REQ.INSERT_UPDATE_USERDETAILS,param);
            if (userDetail.IsSuccess) {
                if (userDetail.Message == 'User updated successfully') {
                    this.getEmployeeDetail();
                    this.toaster.success('User updated successfully', 'Success!');
                    this.edituserinfo = false;
                }
            }
            else {
                this.toaster.error(userDetail.Message, 'Error!');
            }
        }
        catch (error){console.log(error)}
        finally {this.ngxLoader.stop();}
    }

    activeuser(user) {
        this.activeuserbyadmin = true;
        this.userdetail = user;

    }
    //Implement for active user
    async activeusernow() {
        const param = {
            'UserId': this.userdetail.userId,
            'ActiveBy': this.userDetails.userId
        };

        try{
            const activeUser = await this.CRS.setGetData(this.REQ.ACTIVE_USER,param)
            if (activeUser == false) {
                this.toaster.error(activeUser.Message, 'Error!');
            }
            if (activeUser == true) {
                this.toaster.success('User Active Successfully!');

                this.getEmployeeDetail();
                this.activeuserbyadmin = false;
            }
        }
        catch {}
    }

    deleteuser(user) {
        this.deleteuserbyadmin = true;
        this.userdetail = user;

    }

    //implement for deactive user
    async deleteusernow() {
        const param = {
            'UserId': this.userdetail.userId,
            'InActiveBy': this.userDetails.userId
        };
        try{
            const inActive = await this.CRS.setGetData(this.REQ.INACTIVE_USER,param)
            if (inActive == false) {
                this.toaster.error(inActive.Message, 'Error!');
            }
            if (inActive == true) {
                this.toaster.success('User Deactivate Successfully!');

                this.getEmployeeDetail();
                this.deleteuserbyadmin = false;
            }
        }
        catch{}
    }

    resetPassword(employee) {
        this.resetEmployee = employee;
        this.resetPasswordForuser = true;
    }


    //implement for reset password
    async resetNow() {
        const param = {
            'UserId': this.resetEmployee.userId,
            'emailaddress': this.resetEmployee.emailaddress
        };
        try {
            const details = await this.CRS.setGetData(this.REQ.RESETUSER_PASSWORD_BYADMIN,param);
            if (details.IsSuccess == false) {
                this.toaster.error(details.Message, 'Error!');
            }
            if (details.IsSuccess == true) {
                this.toaster.success(details.Message, 'Success!');

                this.getEmployeeDetail();
                this.resetPasswordForuser = false;
            }
        }
        catch {}
    }


    OnStatusClick(statusid) {
        this.isActive = statusid;
        if (statusid == '5') {
            this.getAllBranchList();
        } else if (statusid == '6') {
            this.getAllPrifix();
        } else if (statusid == '4') {
            this.getKycData(this.statusId, 1, this.pageSize);
        } 
        else if (statusid == '7') {
            this.reportTab('statusReport');
        }
    }

    //implement for get RM list for spacific branch
    async getRmfromBranch(event, branchDetails) {
        this.selectedbranch = this.branchdetails;

        this.rmdetails = [];
        const param = {
            'BranchName': branchDetails.branch_name
        };
        try {
            this.rmdetails = await this.CRS.setGetData(this.REQ.GET_ALL_RMBY_BRANCH,param);
        }
        catch {}
    }


     //implement for get kyc list for spacific branch
     async getkycfromBranch(selectBranch, kycteam) {
        this.selecekyctedbranch = kycteam;

        this.kycdetails = [];
        const param = {
            'BranchName': selectBranch == 'All' ? 'ALL' : kycteam.KycBranchName
        };
        try {
            let allBranch = await this.CRS.setGetData(this.REQ.GET_ALL_KYCUSER_BYBRANCH,param);
            selectBranch == 'All' ? this.KYCPersionList = allBranch :  this.kycdetails = allBranch
        }
        catch {}
    }

    //Implement for get RBH list
    async getAllekycbyRBH(status) {
        this.ekycData = [];
        this.p = 1;
        this.pageCount = 0;
        const param = {
            'StatusId': status,
            'UserId': this.userDetails.userId

        };
        try {
            this.ekycData = await this.CRS.setGetData(this.REQ.GET_ALLAPPLICATION_DETAILSFO_RRBH,param);
            this.pageCount = this.ekycData.length;
        }
        catch {}
    }

    onKycPageChange(pageNumber) {
        if (this.userDept == 'RBH') {
            this.p = Number(pageNumber);
            return;
        }

        this.getKycData(this.statusId, pageNumber, this.pageSize);
    }

    onKycPageSizeChange(pageSize) {
        this.pageSize = Number(pageSize);
        this.p = 1;
        if (this.userDept != 'RBH') {
            this.getKycData(this.statusId, 1, this.pageSize);
        }
    }

    //Implement for kyc data
    async getAllekyc(status) {
        this.ngxLoader.start();
        this.ekycData = [];
        const param = {
            'StatusId': status
        };
        try {
            this.ekycData = await this.CRS.setGetData(this.REQ.GET_ALLAPPLICATION_DETAILS,param)
        }
        catch (error){console.log(error)}
        finally {this.ngxLoader.stop();}
    }

    

    /**Implement for get ekyc data */
    async getKycData(satusId, pageNumber, pageSize) {
        this.ngxLoader.start();
        this.p = Number(pageNumber);
        this.pageSize = Number(pageSize);
        this.statusId = satusId;
        const param = {
            'StatusId': satusId,
            'PageNumber': this.p,
            'PageSize': this.pageSize
        };
        this.pageCountArray = [];
        this.searchlength = 0;
        try {
            const kycDetail = await this.CRS.setGetData(this.REQ.GET_ALLAPPLICATION_DETAILSPAGEWISE,param)
            if(kycDetail){
                this.ekycData = kycDetail.responseList;
                this.pageCount = kycDetail.Count.RecordCnt;
            }
        }
        catch (error){console.log(error)}
        finally {this.ngxLoader.stop();}
    }


    /**Implement for get reject remark */
    async viewAllRemark(kycdetails, stage) {
        this.rmdetails = [];
        const param = {
            'EkycId': kycdetails.eKycApplicationId
        };
        try {
            const remarkData = await this.CRS.setGetData(this.REQ.GET_REMARKS_BY_EKYCID,param)
            if(remarkData){
                this.viewRemark = true;
                this.viewremarks = remarkData;
            }
        }
        catch (error){console.log(error)}
        finally {}

    }

    /**Implement for delete kyc */
    async deletekycbyadmin(deletereason) {
        const param = {
            'DelCustomerId': this.kycdata.CustomerId,
            'DelEkycAppId': this.kycdata.eKycApplicationId,
            'DeleteBy': this.userDetails.userId,
            'ReasonToDelete': deletereason,

        };
        try {
            const deletedData = await this.CRS.setGetData(this.REQ.DELETE_ALL_EKYC_INFORMATION,param);
            if (deletedData.IsSuccess) {
                this.toaster.success(deletedData.Message);
            } else {
                this.toaster.error(deletedData.Message);
            }
            this.getKycData(this.currentstage, 1, this.pageSize);
            this.deletekyc = false;
        }
        catch (error){console.log(error)}
        finally {}
    }

    /**Implement for transform lead one RM TO onother RM */
    async transfertorm(branchid, rmid) {
        const param = {
            'eKycAppId': this.selectedkyc.eKycApplicationId,
            'AssignTo': rmid,
            'TransferBy': this.userDetails.userId,

        };
        try {
            await this.CRS.setGetData(this.REQ.EKYC_TRANSFER_TOANOTHERRMBY_ADMIN,param)
            this.toaster.success('KYC Transfered Successfully');
            this.getKycData(this.currentstage, 1, this.pageSize);
            this.rmtransfer = false;
        }
        catch (error){console.log(error)}
        finally {}
       
    }

    /**Implement for transform lead one KYC person TO other KYC person */
    async transfertokyc(branchid, kycid) {
        const param = {
            'eKycAppId': this.selectedekycforkyc.eKycApplicationId,
            'BranchId': branchid.KycBranchId,
            'ReAssignedKYCUserId': kycid,
            'SubmittedUserId': this.userDetails.userId,

        };
        try {
            await this.CRS.setGetData(this.REQ.EKYC_APPLICATION_REASSIGNED_TOANOTHERKYC,param)
            this.toaster.success('KYC Transfered Successfully');
            this.getKycData(this.currentstage, 1, this.pageSize);
            this.kyctransfer = false;
        }
        catch (error){console.log(error)}
        finally {}

    }

    /**Implement for add client prefix */
    openAddClientCodeDialog() {
        this.addclientcode = { prefix: '', digit: null };
        this.addclientcodemodal = true;
    }

    async addclientcodedata() {
        if (!this.canCreateClientCode) {
            return;
        }
        const param = {
            'Prefix': this.addclientcode.prefix,
            'PrefixDigit': this.addclientcode.digit,
            'CreatedBy': this.userDetails.userId,
        };

        try {
            const clientPrifix = await this.CRS.setGetData(this.REQ.INSERT_CLIENT_CODEPREFIX_MASTER,param)
            if(clientPrifix){
                this.toaster.success('Client Code Added Successfully');
                this.getAllPrifix();
                this.addclientcodemodal = false;
            }
            else{
                this.toaster.error('Prefix Id used be another person. Can not been deleted.');
            }
        }
        catch (error){console.log(error)}
        finally {}
    }

    deleteKYCdetails(itememployee, status) {

        this.delete_reason = '';
        this.kycdata = itememployee;
        this.currentstage = status;
        this.deletekyc = true;
    }

    deleteclientcode(data) {
        this.deletedata = data;
        this.deleteclientcodedata = true;

    }

    /**Implement for delete client prefix */
    async deleteclientcodenow() {
        const param = {
            'PrefixId': this.deletedata.PrefixId
        };
        try {
            await this.CRS.setGetData(this.REQ.DELETE_CLIENT_CODEPREFIX,param)
            this.toaster.success('Client Code Deleted Successfully');
            this.getAllPrifix();
            this.deleteclientcodedata = false;
        }
        catch (error){console.log(error)}
        finally {}
    }

    openPdf(url) {
        window.open(url);

    }

    openKraForm() {
        this.modalKraPDF = true;
        // this.kraUserData = data;
        this.kraPDFUrl = '';
    }

    //Implement for KRA
    async submitKraForm() {
        this.kraForm.value.loading = true;
        this.kraPDFUrl = '';
        const param = {
            'PanNumbers': this.kraForm.value.pan,
        };
        try {
            const kraData =  await this.CRS.setGetData(this.REQ.GENERATE_BULK_KRASIGNED_PDF,param)
            if(kraData){
                this.kraPDFData = kraData;
                this.kraPDFUrl = this.kraPDFData.ZipFolderPath;
                this.kraForm.value.loading = false;
                this.kraForm.reset();
                if (this.kraPDFUrl == '') {
                    this.toaster.error('Data not found', 'Failed');
                }
                if (!this.kraPDFData.ResponseStatus) {
                    this.toaster.error('Invalid PAN number. please try again', 'Failed');
                }

            }
        }
        catch (error){
            this.toaster.error(error);
            this.kraForm.reset();
            this.kraForm.value.loading = false;
        }
        finally {}
    }
    

    downloadFolder() {
        const link = document.createElement('a');
        link.setAttribute('target', '_blank');
        link.setAttribute('href', this.kraPDFUrl);
        link.setAttribute('download', `XML`);
        document.body.appendChild(link);
        link.click();
        link.remove();
    }

    //open aadhar xml form
    openAadharForm() {
        this.modalAdharXml = true;
        this.aadharpdf = '';
    }
    //Implement for submit aadhar
    //Implement for submit aadhar
    submitAadharForm() {
        this.aadharForm.value.loading = true;
        this.aadharpdf = '';
        const param = {
            panNumbers: this.aadharForm.value.pan
        };
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        this.http.post(
            environment.newKYCAPI + this.REQ.DOWNLOAD_BULK_AADHAR_XML_NEW,
            param,
            {
                headers: headers,
                responseType: 'blob'
            }
        ).subscribe({
            next: (res: Blob) => {
                 this.aadharForm.reset();
                this.aadharForm.value.loading = false;
                this.downloadAdharXML(res)
            }, error: async (err: HttpErrorResponse) => {
                this.aadharForm.reset();
                this.aadharForm.value.loading = false;
                if (err.error instanceof Blob) {
                    const errorResponse = await this.parseBlobError(err.error);

                    this.toaster.error(
                        errorResponse.responseException.exceptionMessage
                    );
                }

            }
        })

    }

    private parseBlobError(blob: Blob): Promise<any> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => {
                try {
                    resolve(JSON.parse(reader.result as string));
                } catch (e) {
                    reject(e);
                }
            };

            reader.onerror = reject;
            reader.readAsText(blob);
        });
    }

    //downloadXML kra
    downloadAdharXML(aadharData) {
       const blobUrl = URL.createObjectURL(aadharData);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = 'downloaded-file.zip';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
    }


    replaceSpace(e) {

        var result = e.replace(/[!@#$%^&*() ]/g, '');

        this.kraForm = this.formBuilder.group({
            pan: [result, [Validators.required, Validators.pattern('^[a-zA-Z0-9]+(,[a-zA-Z0-9]+)*$')]],
            loading: [false]
        });
    }

    reportTab(statusid: string,) {
        this.tabActive = statusid;
    }
    /**Implement apis for reports panel */
    /**Implement for get report status data and download report */
    async reportByStatus(Isexport, pageSize, pageNum) {
        if (!Isexport) {
            this.pageSize = pageSize;
        }
        this.ngxLoader.start();
        const param = {
            'UserId': this.userDetails.userId,
            'IsExport': Isexport,
            'PageNumber': pageNum,
            'PageSize': pageSize,
            "FromDate": this.frmDateStatus ? this.datepipe.transform(this.frmDateStatus, 'yyyy/MM/dd') : null,
            "ToDate": this.toDateStatus ? this.datepipe.transform(this.toDateStatus, 'yyyy/MM/dd') : null,
        };

        try {
            const reportData =  await this.CRS.setGetData(this.REQ.GETDAILY_STATUS_REPORTANDEXPORT,param)
            if (!Isexport) {
                if (reportData.responseList.length > 0) {
                    this.statusDataReport = reportData.responseList;
                } else {
                    this.statusDataReport = null;
                }
                this.p = pageNum;
                this.pageCount = reportData.Count.RecordCnt;
            } else {
                if (reportData.ExcelFile.FilePath) {
                    let element = document.createElement('a');
                    element.setAttribute('href', reportData.ExcelFile.FilePath);
                    element.style.display = 'none';
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                } else {
                    this.toaster.error('Something went wrong', 'Error!');
                }
            }
        }
        catch (error){
            this.toaster.error(error);
            this.aadharForm.reset();
            this.aadharForm.value.loading = false;
        }
        finally {this.ngxLoader.stop();}
    }

    //reset status report
    resetStatusReport() {
        this.frmDateStatus = '';
        this.toDateStatus = '';
        this.statusDataReport = null;
    }

    /**Implement for get Referral report data and download report */
    async reportByReferral(Isexport, pageSize, pageNum) {
        if (!Isexport) {
            this.pageSize = pageSize;
        }
        this.ngxLoader.start();
        const param = {
            'UserId': this.userDetails.userId,
            'IsExport': Isexport,
            'PageNumber': pageNum,
            'PageSize': pageSize,
            "FromDate": this.frmDateReferral ? this.datepipe.transform(this.frmDateReferral, 'yyyy/MM/dd') : null,
            "ToDate": this.toDateReferral ? this.datepipe.transform(this.toDateReferral, 'yyyy/MM/dd') : null,
        };

        try {
            const referralData =  await this.CRS.setGetData(this.REQ.GET_CLIENT_REFERRAL_REPORTANDEXPORT,param)
            if (!Isexport) {
                if (referralData.responseList.length) {
                    this.referralDataReport = referralData.responseList;
                } else {
                    this.referralDataReport = null;
                }

                this.p = pageNum;
                this.pageCount = referralData.Count.RecordCnt;
            } else {
                if (referralData.ExcelFile.FilePath) {
                    let element = document.createElement('a');
                    element.setAttribute('href', referralData.ExcelFile.FilePath);
                    element.style.display = 'none';
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                } else {
                    this.toaster.error('Something went wrong', 'Error!');
                }
            }
        }
        catch (error){
        }
        finally {this.ngxLoader.stop();}
    }

    //reset Referral Report
    resetReferralReport() {
        this.frmDateReferral = '';
        this.toDateReferral = '';
        this.referralDataReport = null;
    }
    /**Implement for get authorize report data and download report */
    async reportByauthorize(Isexport, pageSize, pageNum) {
        if (!Isexport) {
            this.pageSize = pageSize;
        }
        this.ngxLoader.start();
        const param = {
            'UserId': this.userDetails.userId,
            'IsExport': Isexport,
            'PageNumber': pageNum,
            'PageSize': pageSize,
            "FromDate": this.frmDateAuthorize ? this.datepipe.transform(this.frmDateAuthorize, 'yyyy/MM/dd') : null,
            "ToDate": this.toDateAuthorize ? this.datepipe.transform(this.toDateAuthorize, 'yyyy/MM/dd') : null,
        };

        try {
            const authorizeData =  await this.CRS.setGetData(this.REQ.GET_AUTHORIZE_REPORTAND_EXPORT,param)
            if (!Isexport) {
                if (authorizeData.responseList.length) {
                    this.authorizeDataReport = authorizeData.responseList;
                } else {
                    this.authorizeDataReport = null;
                }
                this.p = pageNum;
                if (authorizeData.Count) {
                    this.pageCount = authorizeData.Count.RecordCnt;
                }
            } else {
                if (authorizeData.ExcelFile.FilePath) {
                    let element = document.createElement('a');
                    element.setAttribute('href', authorizeData.ExcelFile.FilePath);
                    element.style.display = 'none';
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                } else {
                    this.toaster.error('Something went wrong', 'Error!');
                }
            }
        }
        catch (error){
        }
        finally {this.ngxLoader.stop();}

    }

    //resetauthorizeReport
    resetauthorizeReport() {
        this.frmDateAuthorize = '';
        this.toDateAuthorize = '';
        this.authorizeDataReport = null;
    }


    /** API integration to upload block payout/fund file */
    handleDebitFundFile(files: FileList) {
        const positionExchangeType = files.item(0).name.split('.').pop();
        if (positionExchangeType === 'csv') {
            this.uploadFile = files.item(0);
            this.uploadFileName = this.uploadFile.name;
        } else {
            this.toaster.error('Only CSV files are allowed');
            this.seedingFile = '';
        }
    }
    //Implement for upload aadhar file
    async submitSeeding(e, upload) {
        const formData: FormData = new FormData();
        formData.append('file', this.uploadFile, this.uploadFile.name);
        try{
            const aadharSeeding = await this.CRS.setGetData(this.REQ.UPLOAD_PANAADHAR_FILE,formData)
            if (aadharSeeding.IsSuccess) {
                this.toaster.success('File upload successfully', 'Success!');
                this.seedingFile = '';
            }
        }
        catch (error){}
        finally {}
    }

    /*************************OFFLINE FILE UPLOADER INTEGRATION/FUNCTIONALITY*************************/

    handleOfflineUploaderFile(files: FileList) {
        const positionExchangeType = files.item(0).name.split('.').pop();
        if (positionExchangeType === 'csv') {
            this.offlineUploaderFileToUpload = files.item(0);
            this.offlineUploaderFileName = this.offlineUploaderFileToUpload.name;
        } else {
            this.toaster.error('Only CSV files are allowed');
        }
    }

    //implement for bulk upload
    offlineUploaderFile() {
        this.ngxLoader.start();
        const fd: FormData = new FormData();
        fd.append('File', this.offlineUploaderFileToUpload, this.offlineUploaderFileToUpload.name);
        this.http.post(this.REQ.UPLOAD_PHYSICAL_CLIENT_REFERRAL, fd)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    this.offlineUploaderFileName = 'Please upload file';
                    const uploaderData = val.data
                    if(val.data.IsError){
                        this.toaster.error(uploaderData.ResponseException.ExceptionMessage);
                    }
                    else{
                         this.uploaderResModal = true;
                         this.toaster.success('FIle Uploaded Successfully');
                         this.uploaderResponse = val.data.Result.PAResponse;
                    }
                    
                   
                }, error => {
                    this.ngxLoader.stop();
                     this.offlineUploaderFileName = 'Please upload file';
                   this.toaster.error(error.error.message);
                }
            );
    }

    //implement for insert singal client
    insertSingleClient() {
        this.offlineFileObj.loading = true;
        this.offlineFileObj.Mobile_No = this.offlineFileObj.Mobile_No.toString();
        this.http.post(this.REQ.INSERT_PHYSICAL_CLIENT_REFERAL,
            this.offlineFileObj).subscribe((val:any) => {
                this.offlineFileObj.loading = false;
                   this.offlineFileObj = {
                    loading: false,
                    Mobile_No: '',
                    Email_Id: '',
                    Client_Id: '',
                    Client_Name: '',
                    GRP1ACTIVE: 'Y',
                    GRP2ACTIVE: 'Y',
                    SUB_BRANCH_CODE: '',
                    POA: '',
                    DpId:'',
                    AccountType :''
                };
                const insertData = val.data
                insertData.IsError ?  this.toaster.error(insertData.ResponseException.ExceptionMessage) :
                this.toaster.success(val.data.Result.Reason);
             
            }, error => {
                this.offlineFileObj.loading = false;
                this.toaster.error(error.error.ResponseException.ExceptionMessage);
            });
    }

    checkValidations() {
        if (this.offlineFileObj.Client_Name !== '' && this.offlineFileObj.Client_Id !== ''
            && this.offlineFileObj.Mobile_No !== '' && this.offlineFileObj.Email_Id !== ''
            && this.offlineFileObj.SUB_BRANCH_CODE !== '' && this.offlineFileObj.POA !== '' && this.offlineFileObj.DpId !== '' && this.offlineFileObj.DpId.length >= 16) {
            return false;
        } else {
            return true;
        }
    }

    // Custom password policy
    passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/;


    isPasswordValid(event) {
        if (this.passwordPattern.test(event)) {
            this.passwordPolicy = ''
            this.invalidPassword = false

        } else {
            this.invalidPassword = true
            this.passwordPolicy = "Password must be at least 8 characters and contain at least one number, one lowercase letter, one uppercase letter, and one special character."
        }
    }


        //implement for multiselect
        multiSelect(ekycId:any, event){
            if(this.selectedLead.length < 10){
                const checked = event.target.checked;
                if(checked){
                    this.selectedLead.push(ekycId)
                }
                else{
                    let ekycIndex = this.selectedLead.indexOf(ekycId)
                    this.selectedLead.splice(ekycIndex,1)
                }
                console.log(this.selectedLead)
            }
            else{
                this.toaster.error("You cant select more than 10 leads");
            }
        }

        //implement for lead transfer
        async transferLead(){
            if(this.transferForm.valid){
                this.ngxLoader.start();
                const param = {
                    "OldKycUserId":this.transferForm.value.transferFrom,
                    "ReAssignedKYCUserId":this.transferForm.value.transferTo,
                    "SubmittedUserId":this.userDetails.userId
                }
                try{
                    const transfermData = await this.CRS.setGetData(this.REQ.REASSIGNED_TO_ANOTHERKYC,param)
                    if(transfermData){
                        this.toaster.success('Lead Transfer successful')
                        this.transferAllRMLead = false
                        this.getKycData(this.currentstage, 1, this.pageSize);
    
                    }
                    else{
                        this.toaster.error('failed')
                    }
                }
                finally{
                    this.ngxLoader.stop();
                    this.transferForm.reset()
                }
            }
        }

        //Submit ricing plan
        submitPlan(){
            this.loading = true
            const param = {
                "clientId": this.pricingForm.value.clientCode,
                "amount": this.pricingForm.value.ammount
            };
            this.http.post(this.REQ.ZERO_BROKERAGE_ENTRY, param)
            .subscribe(
                (res:any) => {
                    this.pricngDetails = res && res.Result ? res.Result.data : null;;
                    this.loading = false
                    this.pricingForm.reset()
        
                },
                error => {
                console.log(error)
                 this.loading = false
                this.pricingForm.reset()
                //this.toaster.error(error.error.message)
                }
            )
        }

        
    /*************************upload modification communication*************************/

    uploadCommunicatinFile(files: FileList) {
        const positionExchangeType = files.item(0).name.split('.').pop();
        if (positionExchangeType === 'xlsx') {
            this.ngxLoader.start();
            this.communicationFile = files.item(0);
            this.communicationUploader()
        } else {
            this.toaster.error('Only xlsx files are allowed');
        }
    }

    //implement for bulk upload
    communicationUploader() {
        this.ngxLoader.start();
        const fd: FormData = new FormData();
        fd.append('ExcelFile', this.communicationFile, this.communicationFile.name);
        this.http.post(this.REQ.BULK_SEND_MODIFICATION_COMMUNICATION, fd)
            .subscribe(
                (val: any) => {
                    this.ngxLoader.stop();
                    if(val.Result.responseStatus){
                        this.toaster.success('File uploaded successful');
                    }
                    this.communicationFile = null;
                   
                }, error => {
                    this.ngxLoader.stop();
                    this.communicationFile = null
                   this.toaster.error(error.error.Message);
                }
            );
    }

    //implement for download sample file
    downloadSampleFile(){
        this.loading = true
        this.http.post(this.REQ.DOWNLOAD_SAMPLE_EXCEL, {templateKey: "Modifications"})
            .subscribe(
                (val: any) => {
                   this.loading = false
                    const base64Data = val.Result;
                    const fileName = 'communication_response.xlsx';
                    const mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

                    const blob = this.base64ToBlob(base64Data, mimeType);
                    const url = window.URL.createObjectURL(blob);

                    const a = document.createElement('a');
                    a.href = url;
                    a.download = fileName;
                    a.click();
                    window.URL.revokeObjectURL(url);
                   
                }, error => {
                     this.loading = false
                    this.ngxLoader.stop();

                   this.toaster.error(error.error.Message);
                }
            );
    }

    //method for Convert base64 to excel 
    base64ToBlob(base64: string, mimeType: string): Blob {
        const byteCharacters = atob(base64);
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        return new Blob([byteArray], { type: mimeType });
    }

    downloadAccountDoc(path,docType,ekycid){
        const fileName = path.split(/[\\/]/).pop();
        this.CRS.getKycDocumentsNew(fileName,docType,ekycid)
    }

}
