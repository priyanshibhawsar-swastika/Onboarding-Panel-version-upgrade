import { CommonModule } from '@angular/common';
import { Component, Directive, Host, Input, NgModule, Optional, SkipSelf } from '@angular/core';

@Directive({
    selector: 'table[mfData]',
    exportAs: 'mfDataTable',
    standalone: false
})
export class DataTableDirective {
  data: any[] = [];
  activePage = 1;
  sortBy: string | null = null;
  sortOrder: 'asc' | 'desc' = 'asc';

  private sourceData: any[] = [];
  private pageSize = 10;

  @Input()
  set mfData(value: any[] | null | undefined) {
    this.sourceData = Array.isArray(value) ? value : [];
    this.activePage = 1;
    this.refresh();
  }

  @Input()
  set mfRowsOnPage(value: number | string) {
    const pageSize = Number(value);
    if (Number.isFinite(pageSize) && pageSize > 0) {
      this.pageSize = pageSize;
      this.activePage = 1;
      this.refresh();
    }
  }

  get rowsOnPage(): number {
    return this.pageSize;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.sourceData.length / this.pageSize));
  }

  sort(by: string): void {
    this.sortOrder = this.sortBy === by && this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.sortBy = by;
    this.refresh();
  }

  setPage(page: number): void {
    this.activePage = Math.min(Math.max(1, page), this.totalPages);
    this.refresh();
  }

  setRowsOnPage(rows: number): void {
    if (Number.isFinite(rows) && rows > 0) {
      this.pageSize = rows;
      this.activePage = 1;
      this.refresh();
    }
  }

  private refresh(): void {
    let rows = this.sourceData.slice();
    if (this.sortBy) {
      const key = this.sortBy;
      const direction = this.sortOrder === 'asc' ? 1 : -1;
      rows.sort((left, right) => {
        const leftValue = left == null ? null : left[key];
        const rightValue = right == null ? null : right[key];
        if (leftValue == null || rightValue == null) {
          return leftValue == null ? (rightValue == null ? 0 : -direction) : direction;
        }
        if (typeof leftValue === 'number' && typeof rightValue === 'number') {
          return (leftValue - rightValue) * direction;
        }
        return String(leftValue).localeCompare(String(rightValue), undefined, {
          numeric: true,
          sensitivity: 'base'
        }) * direction;
      });
    }
    const start = (this.activePage - 1) * this.pageSize;
    this.data = rows.slice(start, start + this.pageSize);
  }
}

@Component({
    selector: 'mfDefaultSorter',
    template: '<ng-content></ng-content>',
    host: {
        '(click)': 'sort()',
        '[style.cursor]': '"pointer"'
    },
    standalone: false
})
export class DefaultSorterComponent {
  @Input() by = '';

  constructor(
    @Optional() @Host() @SkipSelf() private table: DataTableDirective | null
  ) {}

  sort(): void {
    this.table?.sort(this.by);
  }
}

@Component({
    selector: 'mfBootstrapPaginator',
    template: `
    <div class="mf-bootstrap-paginator" *ngIf="table">
      <label>
        Rows per page
        <select [value]="table.rowsOnPage" (change)="setRowsOnPage($event)">
          <option *ngFor="let rows of rowsOnPageSet" [value]="rows">{{ rows }}</option>
        </select>
      </label>
      <button type="button" [disabled]="table.activePage <= 1" (click)="setPage(table.activePage - 1)">Previous</button>
      <span>{{ table.activePage }} / {{ table.totalPages }}</span>
      <button type="button" [disabled]="table.activePage >= table.totalPages" (click)="setPage(table.activePage + 1)">Next</button>
    </div>
  `,
    standalone: false
})
export class BootstrapPaginatorComponent {
  @Input() rowsOnPageSet: number[] = [10, 25, 50];

  constructor(
    @Optional() @Host() @SkipSelf() public table: DataTableDirective | null
  ) {}

  setRowsOnPage(event: Event): void {
    const value = Number((event.target as HTMLSelectElement).value);
    this.table?.setRowsOnPage(value);
  }

  setPage(page: number): void {
    this.table?.setPage(page);
  }
}

@NgModule({
  imports: [CommonModule],
  declarations: [DataTableDirective, DefaultSorterComponent, BootstrapPaginatorComponent],
  exports: [DataTableDirective, DefaultSorterComponent, BootstrapPaginatorComponent]
})
export class DataTableModule {}
