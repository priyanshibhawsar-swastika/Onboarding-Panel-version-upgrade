import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';

@Component({
    selector: 'ngx-imageviewer',
    template: '<img *ngIf="src" [src]="src" [ngStyle]="style" alt="Uploaded document">',
    styles: [`
    :host {
      display: block;
      max-width: 100%;
    }

    img {
      display: block;
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
  `],
    standalone: false
})
export class ImageViewerComponent {
  @Input() src: string | null | undefined;
  @Input() style: Record<string, string> = {};
}

@NgModule({
  imports: [CommonModule],
  declarations: [ImageViewerComponent],
  exports: [ImageViewerComponent]
})
export class ImageViewerModule {}
