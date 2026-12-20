export class ImpossibleCaseError extends Error {
  constructor(value: never) {
    super(`Impossible case: ${String(value)}`);
    this.name = 'ImpossibleCaseError';
  }
}

export class InputError extends Error {
  constructor(lineNumber: number, problem: string) {
    super(`Line ${lineNumber}: ${problem}`);
    this.name = 'InputError';
  }
}
