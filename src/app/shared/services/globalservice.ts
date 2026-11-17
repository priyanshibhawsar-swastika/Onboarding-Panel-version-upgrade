import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root', // This makes the service available application-wide
  })
export class GlobalStageArrayService {
    //private currency: string;
    private StageArray: any[] = [
        { "StageId": 1, "StageName": "PAN", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false},
        { "StageId": 2, "StageName": "Aadhaar", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 3, "StageName": "Basic Details", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 4, "StageName": "Address", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 5, "StageName": "Regulatory Info", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 6, "StageName": "Segments", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 7, "StageName": "Document Upload", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 8, "StageName": "Brokerage", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 9, "StageName": "Additional Details", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 10, "StageName": "Review", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 11, "StageName": "Televerification", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 14, "StageName": "Guardian PAN", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 15, "StageName": "Guardian Details", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false },
        { "StageId": 16, "StageName": "Guardian Address", "IsHide": false, "IsEnabled": false, "IsHighlight": false, "IsReject": false }
    ];
    constructor() {
        // console.log(this.StageArray)
    }

    // Looks up a stage entry by StageId. Returns undefined (instead of throwing) when the
    // caller passes a StageId that isn't in StageArray - e.g. a backend remark/stage number
    // that hasn't been mapped/added yet.
    private findStage(stageId) {
        return this.StageArray.find(x => x.StageId == stageId);
    }

     ///////// SET StageArray By Category //////////////
    private getStageById(stageId: number): any {
        return this.StageArray.find(x => x.StageId == stageId);
    }

    setStageArrayHide(IsHideStageId, IsHideValue: boolean) {
        const stage = this.getStageById(IsHideStageId);
        if (stage) {
            stage.IsHide = IsHideValue;
        }
    }

    setStageArrayEnabled(IsEnabledStageId, IsEnabledValue: boolean) {
        const stage = this.getStageById(IsEnabledStageId);
        if (stage) {
            stage.IsEnabled = IsEnabledValue;
        }
    }

    setStageArrayHighlight(IsHighlightStageId) {
        this.StageArray.forEach(element => {
            if (element.StageId == IsHighlightStageId)
                element.IsHighlight = true;
            else
                element.IsHighlight = false;
        })
    }

    setStageArrayReject(IsRejectStageId, IsRejectValue: boolean) {
        const stage = this.getStageById(IsRejectStageId);
        if (stage) {
            stage.IsReject = IsRejectValue;
        }
    }

    ///////// GET StageArray By Category //////////////
    getStageArrayHide(StageId) {
        const stage = this.getStageById(StageId);
        return stage ? stage.IsHide : false;
    }

    getStageArrayEnabled(StageId) {
        const stage = this.getStageById(StageId);
        return stage ? stage.IsEnabled : false;
    }

    getStageArrayHighlight(StageId) {
        const stage = this.getStageById(StageId);
        return stage ? stage.IsHighlight : false;
    }

    getStageArrayReject(StageId) {
        const stage = this.getStageById(StageId);
        return stage ? stage.IsReject : false;
    }
    ///////// GET All //////////////
    getStageArray() {
        return this.StageArray;
    }

    ///////// ReSet All //////////////
    resetStageArray() {
        this.StageArray.forEach(element => {
            element.IsHide = false;
            element.IsEnabled = false;
            element.IsHighlight = false;
            element.IsReject = false;
        })
        return this.StageArray;
    }
}