import { ImpossibleCaseError } from '../utils/error.ts';
import type { Orientation } from './orientation.ts';

export interface Position {
  x: number;
  y: number;
}

export function stepForward(position: Position, orientation: Orientation): Position {
  switch (orientation) {
    case 'N':
      return { x: position.x, y: position.y + 1 };
    case 'E':
      return { x: position.x + 1, y: position.y };
    case 'S':
      return { x: position.x, y: position.y - 1 };
    case 'W':
      return { x: position.x - 1, y: position.y };
    default:
      throw new ImpossibleCaseError(orientation);
  }
}
