import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RequestEnumService {

  constructor() { }

     /**************************LOGIN RELATED APIs****************************/
     public readonly TOKEN: string = 'token';
     public readonly GET_API_ACCESSKEY: string = 'auth/api/token/GetAPIAccessKey';
     public readonly GENERATE_OTP_GENERATEOTP: string = 'auth/api/login/GenerateOTP';
     public readonly VERIF_YOTP: string = 'auth/api/login/VerifyOTP';
     public readonly VERIFY_MPIN: string = 'auth/api/login/VerifyMPIN';
     public readonly SETUP_MPIN: string = 'auth/api/login/SetupMPIN';
     public readonly GET_USER_MULTIROLEINFOBYID: string = 'api/UserV2/GetUserMultiRoleInfoById';
     public readonly USER_LOGOUT: string = 'auth/api/user/LogoutV1';
     public readonly FORGOT_PASSWORD: string = 'api/UserV2/ForgotPassword';   
     public readonly TOTP: string = 'auth/api/Login/SetupTOTP';
     public readonly VERIFY_TOTP: string = 'auth/api/Login/VerifyTOTP'; 

     /**************************Account opening****************************/
     public readonly SEARCH_ALLAPPLICATION_SFORKYC: string = 'api/Auditor/SearchAllApplicationsForKYC';
     public readonly SEARCH_CLIENT: string = 'SearchClient';
     public readonly GET_ALL_INPROGRESS_APPLICATIONSPAGINATION: string = 'api/UserV2/getAllInProgressApplicationsPagination';
     public readonly GET_SELF_ANDSUBORDINATE_APPLICATIONSPAGINATIONFORWEB: string = 'api/UserV2/getSelfAndSubOrdinateApplicationsPaginationForWeb';
     
     public readonly EKYC_ADDRESS_DETAILS: string = 'api/EkycData/EkycAddressDetails';
     public readonly GET_ALL_RMBYBRANCH: string = 'UserV2/getAllRMByBranch';
     public readonly EKYC_AADHAR_DETAILS: string = 'api/EkycData/EkycAadharDetails';
     public readonly GET_DOCUMENTS_BY_EKYCID: string = 'api/Auditor/GetDocumentsByEkycId';
     public readonly DOWNLOAD_FILE: string = 'api/FileDownload/downloadFile';
     public readonly SAVE_AADHAR_DETAILS: string = 'api/Customer/saveAadharDetails';
     public readonly GET_ALL_ADDITIONALDETAILS_NEW: string = 'api/AdditionalDetails/GetAllAdditionalDetails_New';
     public readonly EKYC_BASIC_DETAILS: string = 'api/EkycData/EkycBasicDetails';
     public readonly EKYC_USER_IDENTITY: string = 'api/EkycData/EkycUserIdentity';
     public readonly GET_BROKERAGE_BYCOMPANYID: string = 'api/MastersV2/GetBrokerageByCompanyId';
     public readonly PERSON_BY_NAME: string = 'api/Kyc/personByName';
     public readonly EKYC_SEGMENT_DETAILS: string = 'api/EkycData/EkycSegmentDetails';
     public readonly EKYC_BANK_DETAILS: string = 'api/EkycData/EkycBankDetails';
     public readonly GET_VIDEOURLFOR_IPV: string = 'api/MediaMise/GetVideoURLForIPV';
     public readonly ALL_DOCUMENTS_SUBMITTED: string = 'customer/allDocumentsSubmitted';
     public readonly GENERATE_KRASIGNED_PDF: string = 'api/Customer/GenerateKRASignedPdf';
     public readonly CHANGE_STATUS_AUTHORIZE: string = 'KycStatus/ChangeStatusAuthorize';

    /**************************Account Modification****************************/
    public readonly GET_REQUESTDETAILS_BYSTATUSFORKYC: string = 'api/KycModification/GetRequestdetailsByStatusForKYC';
    public readonly GET_REQUESTDETAILS_BYREQUESTID: string = 'api/KycModification/GetRequestdetailsByRequestId';
    public readonly GET_NOMINEE_DETAILS: string = 'api/AdditionalDetails/GetNomineeDetails';
    public readonly COMPLETE_ANDREJECT_REQUESTBYKYC: string = 'api/KycModification/CompleteAndRejectRequestByKYCV1';
    public readonly GET_MODIFICATION_REPORTANDEXPORT: string = 'api/Report/GetModificationReportAndExport';
    public readonly GET_EQCOMCLIENT_DATA: string = 'api/EqComConsent/GetEQComClientData';
    public readonly REPORT_FORE_QCOM: string = 'api/EqComConsent/ReportForEqCom';
    public readonly GET_MODIFICATION_REJECTION_REPORTANDEXPORT: string = 'api/Report/GetModificationRejectionReport';

  /**************************Helpdesk****************************/
  public readonly GET_ALLAPPLICATION_DETAILSPAGEWISE: string = 'api/Auditor/getAllApplicationDetailsPageWise';
  public readonly GET_MODIFICATION_REQUESTDETAILS_ONBOARDING: string = 'api/KycModification/GetModificationRequestdetails_OnBoarding';
  public readonly SEARCH_ALL_CLIENTFORWEB: string = 'api/Auditor/SearchAllClientForWeb';
  public readonly MODIFICATION_COMPLETED_REQUEST: string = 'api/Auditor/Modify_CompletedRequestReportForAuditor';
     
      /**************************Notification****************************/
     public readonly GET_UNASSIGNED_EKYCS: string = 'api/Kyc/GetUnassignedEKycs';
     public readonly UPDATE_ACCEPT_REJECT_STATUSIN_NOTIFICATION: string = 'api/Kyc/UpdateAcceptRejectStatusInNotification';
     public readonly GET_UNASSIGNED_REQUESTS: string = 'api/KycModification/GetUnassignedRequests';
     public readonly UPDATE_ACCEPT_STATUSIN_NOTIFICATION: string = 'api/KycModification/UpdateAcceptStatusInNotification';
     public readonly ACCEPT_MODIFY_NOTIFICATION_FORVIEWCLICK: string = 'api/KycModification/AcceptModifyNotificationForViewClick';
     /**************************User admin****************************/
     public readonly GET_ALLPREFIX_DETAILS: string = 'api/UserV2/GetAllPrefixDetails';
     public readonly GET_ALL_USER_DETAILS: string = 'api/MastersV2/GetAllUserDetails';
     public readonly GET_BRANCH_MASTER: string = 'api/MastersV2/GetBranchMaster';
     public readonly GET_ALL_PREFIXFROMPREFIX_MASTER: string = 'api/UserV2/GetAllPrefixFromPrefixMaster';
     public readonly BIND_BRANCH_MASTER: string = 'api/MastersV2/BindBranchMaster';
     public readonly GET_USER_TYPEMASTER: string = 'api/MastersV2/GetUserTypeMaster';
     public readonly GET_DEPARTMENT_MASTER: string = 'api/MastersV2/GetDepartmentMaster';
     public readonly INSERT_UPDATE_BRANCH: string = 'api/MastersV2/InsertUpdateBranch';
     public readonly SEARCH_ALLCLIENT_FORRBHWEB: string = 'api/Auditor/SearchAllClientForRBHWeb';
     public readonly GET_ALLKYC_BRANCHBY_COMPANYID: string = 'api/AdminTB/getAllKycBranchByCompanyId';
     public readonly GET_ALL_KYC_BRANCH: string = 'api/UserV2/getAllKycBranch';
     public readonly INSERT_UPDATE_USERDETAILS: string = 'api/MastersV2/InsertUpdateUserDetails';
     public readonly GET_ALLAPPLICATION_DETAILSBYCOMPANYID: string = 'api/AdminTB/getAllApplicationDetailsByCompanyId';
     public readonly SEARCH_ALLCLIENTFORWEB_BYCOMPANYID: string = 'api/AdminTB/SearchAllClientForWebByCompanyId';
     public readonly EDIT_CLIENT_CODEPREFIX: string = 'api/UserV2/EditClientCodePrefix'; 
     public readonly ACTIVE_USER: string = 'api/UserV2/ActiveUser';
     public readonly INACTIVE_USER: string = 'api/UserV2/InactiveUser';
     public readonly RESETUSER_PASSWORD_BYADMIN: string = 'api/MastersV2/ResetUserPasswordByAdmin';
     public readonly GET_ALL_RMBY_BRANCH: string = 'api/UserV2/getAllRMByBranch';
     public readonly GET_ALL_KYCUSER_BYBRANCH: string = 'api/UserV2/getAllKycUserByBranch';
     public readonly GET_ALLAPPLICATION_DETAILSFO_RRBH: string = 'api/Auditor/getAllApplicationDetailsForRBH';
     public readonly GET_ALLAPPLICATION_DETAILS: string = 'api/Auditor/getAllApplicationDetails';
     public readonly GET_REMARKS_BY_EKYCID: string = 'api/Auditor/GetRemarksByEkycId';
     public readonly DELETE_ALL_EKYC_INFORMATION: string = 'api/Kyc/DeleteAllEkycInformation';
     public readonly EKYC_TRANSFER_TOANOTHERRMBY_ADMIN: string = 'api/customer/eKycTransferToAnotherRMByAdmin';
     public readonly EKYC_APPLICATION_REASSIGNED_TOANOTHERKYC: string = 'api/Kyc/eKycApplicationReAssignedToAnotherKYC';
     public readonly INSERT_CLIENT_CODEPREFIX_MASTER: string = 'api/UserV2/InsertClientCodePrefixMaster';
     public readonly DELETE_CLIENT_CODEPREFIX: string = 'api/UserV2/DeleteClientCodePrefix';
     public readonly GENERATE_BULK_KRASIGNED_PDF: string = 'api/Customer/GenerateBulkKRASignedPdf';
     public readonly DOWNLOAD_BULK_AADHAR_XML: string = 'api/Customer/DownloadBulkAadharXML';
     public readonly GETDAILY_STATUS_REPORTANDEXPORT: string = 'api/Report/GetDailyStatusReportAndExport';
     public readonly GET_CLIENT_REFERRAL_REPORTANDEXPORT: string = 'api/Report/GetClientReferralReportAndExport';
     public readonly GET_AUTHORIZE_REPORTAND_EXPORT: string = 'api/Report/GetAuthorizeReportAndExport';
     public readonly UPLOAD_PANAADHAR_FILE: string = 'api/Customer/UploadPanAadharFile';

     public readonly INSERT_UPDATE_BOD: string = 'api/UserV2/InsertAndUpdateBODDetails';

     public readonly DOWNLOAD_BULK_AADHAR_XML_NEW: string = 'DownloadBulkAadharXML';
     
     /**************************Remark****************************/
     public readonly SAVE_KYC_REMARKS: string = 'api/RemarksV2/saveKycRemarks';
  
     public readonly RESOLVED_KYC_REMARKSSTATUS: string = 'api/RemarksV2/ResolvedKycRemarksStatus';
     public readonly GET_ALLKYC_REMARKSBYREMARK_FIELDID: string = 'api/RemarksV2/getAllKycRemarksByRemarkFieldId';
     public readonly CHANGE_KYC_REMARKREADSTATUS: string = 'api/RemarksV2/changeKycRemarkReadStatus';
     public readonly CHANGE_STATUS_REJECT: string = 'api/AppStatusV2/ChangeStatusReject';
     public readonly CHANGE_STATUS_PENDINGESIGN: string = 'api/AppStatusV2/ChangeStatusPendingEsign';
     public readonly CHANGE_STATUS_READYTODISPATCH: string = 'api/AppStatusV2/ChangeStatusReadyToDispatch';
     public readonly GET_ALLKYC_REMARKSBY_REMARKFIELDID: string = 'api/RemarksV2/getAllKycRemarksByRemarkFieldId';
     public readonly GET_MODIFY_REMARKMASTER: string = 'api/KycModification/GetModifyRemarkMaster';
     public readonly BIND_REMARKS_FORKYCUSERS: string = 'api/RemarksV2/BindRemarksForKycUsers';
     public readonly GET_ALLREMARKS_FORKYCUSERS: string = 'api/RemarksV2/GetAllRemarksForKycUsers';

     public readonly REASSIGNED_TO_ANOTHERKYC: string = 'api/Kyc/BulkeKycApplicationReAssignedToAnotherKYC';
     public readonly PAN_INQUIRY_API: string = 'api/Validate/PANInquiryAPI';

     public readonly UPLOAD_PHYSICAL_CLIENT_REFERRAL : string = 'api/kyc/PhysicalBulkUploadReferralClient';
     public readonly INSERT_PHYSICAL_CLIENT_REFERAL : string = 'api/kyc/PhysicalClientRefferalCode';

     public readonly ZERO_BROKERAGE_ENTRY : string = 'Client/ZeroBrokerageEntry';
    /***modification communication *****/
    public readonly DOWNLOAD_SAMPLE_EXCEL : string = 'PhysicalClients/DownloadSampleExcel';
    public readonly BULK_SEND_MODIFICATION_COMMUNICATION : string = 'PhysicalClients/BulkSendModificationCommunication';


    /**new apis ***/
    public readonly GET_DOCUMENTS_BY_ID: string = 'GetDocumentsByeKYCId';
    public readonly DOWNLOAD_FILE_NEW: string = 'DownloadFile';
    public readonly GET_EKYC_USER_IDENTITY: string = 'EkycUserIdentity';
    public readonly GET_EKYC_BASIC_DETAILS: string = 'EkycBasicDetails';
    public readonly GET_EKYC_ADDRESS_DETAILS: string = 'EkycAddressDetails';
    public readonly GET_EKYC_REQULATORY_DETAILS: string = 'EkycRegulatoryDetails';
    public readonly GET_EKYC_SEGMENT_DETAILS: string = 'EkycSegmentDetails';
    public readonly GET_EKYC_BANK_DETAILS: string = 'EkycBankDetails';
    public readonly GET_VIDEOURL_IPV: string = 'GetVideoURLForIPV';
    public readonly EKYC_REVIEW_DETAILS: string = 'EkycReviewDetails'
    public readonly GET_EXIST_BROKERAGE: string = 'GetExistingBrokerageDetails';
    public readonly GET_BROKERAGE_BY_COMPANYID: string = 'GetBrokerageByCompanyId';
    // public readonly GET_NOMINEE_DETAILS_NEW: string = 'GetNomineesDetails';
    public readonly GET_ADDITIONAL_DETAILS: string = 'GetAdditionalDetails';
    public readonly GET_ALL_KYC_REMARKS_BY_ID: string = 'getAllKycRemarksByRemarkFieldId';
    public readonly BIND_REMARKS_FOR_KYCUSERS: string = 'BindRemarksForKycUsers';
    public readonly GET_ALL_REMARKS_FOR_KYCUSERS: string = 'GetAllRemarksForKycUsers';
    public readonly SAVE_EKYC_REMARKS: string = 'saveKycRemarks';
    public readonly EKYC_REGULATORY_DETAILS: string = 'EkycRegulatoryDetails';
    public readonly CHECK_STAGE_FORKYCUSER: string = 'CheckStageForKycUser';
    public readonly GET_SIGNED_FORMURL: string = 'GetSignedFormUrl';
    public readonly GET_EKYC_REMARKS: string = 'EkycRemarks';
    public readonly GET_ISREJECTED_REMARKSBYAPPID: string = 'GetIsRejectedRemarksById';
    public readonly UPDATE_STATE_FORREADUNREAD: string = 'UpdateStateForReadUnread';
    public readonly GET_GUARDIAN_ADDRESS: string = 'EkycGuardianAddressDetails';
    public readonly GET_GUARDIAN_PAN: string = 'GetGuardianPan';
    public readonly GET_GUARDIAN_DETAILS: string = 'GetGuardianBasicDetails';
    public readonly GET_NOMINEE_DETAILS_NEW: string = 'GetNomineesDetails';



}
