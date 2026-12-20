import type { Grid } from './grid.ts';
import type { Instruction } from './instruction.ts';
import type { Robot } from './robot.ts';
import { ScentedPositions } from './scented-positions.ts';

export interface RobotReport {
  robot: Robot;
  isLost: boolean;
}

export class World {
  private readonly grid: Grid;
  private readonly scentedPositions = new ScentedPositions();

  constructor(grid: Grid) {
    this.grid = grid;
  }

  executeInstructions(robot: Robot, instructions: Instruction[]): RobotReport {
    let current = robot;

    for (const instruction of instructions) {
      const next = current.execute(instruction);
      const isOnGrid = this.grid.checkContains(next.position);
      if (isOnGrid) {
        current = next;
        continue;
      }

      const hasScent = this.scentedPositions.checkContains(current.position);
      if (hasScent) {
        continue;
      }

      this.scentedPositions.add(current.position);
      return { robot: current, isLost: true };
    }

    return { robot: current, isLost: false };
  }
}
