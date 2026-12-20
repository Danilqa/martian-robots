import { ImpossibleCaseError } from '../utils/error.ts';
import type { Instruction } from './instruction.ts';
import { rotateLeft, rotateRight } from './orientation.ts';
import type { Orientation } from './orientation.ts';
import { stepForward } from './position.ts';
import type { Position } from './position.ts';

export class Robot {
  readonly position: Position;
  readonly orientation: Orientation;

  constructor(position: Position, orientation: Orientation) {
    this.position = position;
    this.orientation = orientation;
  }

  execute(instruction: Instruction): Robot {
    switch (instruction) {
      case 'L':
        return new Robot(this.position, rotateLeft(this.orientation));
      case 'R':
        return new Robot(this.position, rotateRight(this.orientation));
      case 'F':
        return new Robot(stepForward(this.position, this.orientation), this.orientation);
      default:
        throw new ImpossibleCaseError(instruction);
    }
  }
}
