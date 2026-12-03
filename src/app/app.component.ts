import { Component, HostListener } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

// import * as $ from 'jquery';
@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: false
})
export class AppComponent {
    @HostListener('document:contextmenu', ['$event'])
    disableRightClick(event: MouseEvent): void {
        event.preventDefault();
    }
    constructor(
        // private translate: TranslateService
    ) {
        // translate.setDefaultLang('en');
    }
}
