import { Directive, ElementRef, HostListener, Injectable, Input, NgModule } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollToService {
  scrollTo(element: HTMLElement | null | undefined): void {
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

@Directive({
    selector: '[scrollTo]',
    standalone: false
})
export class ScrollToDirective {
  @Input() scrollTo: HTMLElement | null | undefined;

  constructor(private element: ElementRef<HTMLElement>, private scrollService: ScrollToService) {}

  @HostListener('click')
  scroll(): void {
    this.scrollService.scrollTo(this.scrollTo);
  }
}

@NgModule({
  declarations: [ScrollToDirective],
  exports: [ScrollToDirective]
})
export class ScrollToModule {}
