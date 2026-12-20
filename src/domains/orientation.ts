import { ImpossibleCaseError } from '../utils/error.ts';

export type Orientation = 'N' | 'E' | 'S' | 'W';

export function rotateLeft(orientation: Orientation): Orientation {
  switch (orientation) {
    case 'N':
      return 'W';
    case 'W':
      return 'S';
    case 'S':
      return 'E';
    case 'E':
      return 'N';
    default:
      throw new ImpossibleCaseError(orientation);
  }
}

export function rotateRight(orientation: Orientation): Orientation {
  switch (orientation) {
    case 'N':
      return 'E';
    case 'E':
      return 'S';
    case 'S':
      return 'W';
    case 'W':
      return 'N';
    default:
      throw new ImpossibleCaseError(orientation);
  }
}
