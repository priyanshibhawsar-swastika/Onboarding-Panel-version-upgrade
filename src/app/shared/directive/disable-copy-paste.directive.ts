import { Directive, HostListener } from '@angular/core';

@Directive({
    selector: '[appDisableCopyPaste]',
    standalone: false
})
export class DisableCopyPasteDirective {
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    // Disable copy (Ctrl+C), paste (Ctrl+V), and cut (Ctrl+X)
    if ((event.ctrlKey || event.metaKey) && ['c', 'v', 'x'].includes(event.key.toLowerCase())) {
      event.preventDefault();
    }
  }

  constructor() { }

}
