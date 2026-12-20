import type { Position } from './position.ts';

export class Grid {
  private readonly upperRight: Position;

  constructor(upperRight: Position) {
    this.upperRight = upperRight;
  }

  checkContains(position: Position): boolean {
    const isInsideHorizontally = position.x >= 0 && position.x <= this.upperRight.x;
    const isInsideVertically = position.y >= 0 && position.y <= this.upperRight.y;

    return isInsideHorizontally && isInsideVertically;
  }
}
