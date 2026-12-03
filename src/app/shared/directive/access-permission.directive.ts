import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

const RESTRICTED_STATUS_IDS = [2, 3,6, 4];

@Directive({
    selector: '[appAccessPermission]',
    standalone: false
})
export class AccessPermissionDirective {

  @Input('appAccessPermission')
  set statusId(val: number | string) {
    this.viewContainer.clear();
    this.apply(val);
  }

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  private apply(statusId: number | string) {
    if (!RESTRICTED_STATUS_IDS.includes(+statusId)) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      return;
    }

    const view = this.viewContainer.createEmbeddedView(this.templateRef);
    const el = view.rootNodes.find((node: any) => node.nodeType === 1) as HTMLElement;
    
    if (!el) {
      this.viewContainer.clear();
      return;
    }

    const tag = el.tagName.toLowerCase();

    if (tag === 'input') {
      const type = ((el as HTMLInputElement).type || '').toLowerCase();
      if (type === 'checkbox' || type === 'radio') {
        setTimeout(() => {
          el.setAttribute('disabled', 'disabled');
          (el as HTMLInputElement).disabled = true;
        });
      } else {
        el.setAttribute('readonly', 'readonly');
      }
    } else if (tag === 'button') {
      el.setAttribute('disabled', 'disabled');
    } else {
      this.viewContainer.clear();
    }
  }
}
