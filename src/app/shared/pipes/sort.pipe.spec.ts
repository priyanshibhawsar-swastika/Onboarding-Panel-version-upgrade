import { SortPipe } from './sort.pipe';

declare const describe: (description: string, spec: () => void) => void;
declare const it: (description: string, spec: () => void) => void;
declare function expect(actual: unknown): { toBeTruthy(): void };

describe('SortPipe', () => {
  it('create an instance', () => {
    const pipe = new SortPipe();
    expect(pipe).toBeTruthy();
  });
});
