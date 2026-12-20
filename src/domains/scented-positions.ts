import type { Position } from './position.ts';

export class ScentedPositions {
  private readonly keys = new Set<string>();

  add(position: Position): void {
    this.keys.add(this.toKey(position));
  }

  checkContains(position: Position): boolean {
    return this.keys.has(this.toKey(position));
  }

  private toKey(position: Position): string {
    return `${position.x},${position.y}`;
  }
}
