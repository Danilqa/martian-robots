import { readInput } from './app/input.ts';
import { formatReports } from './app/output.ts';
import { World } from './domains/world.ts';

export function runRobots(input: string): string {
  const { grid, robots } = readInput(input);
  const world = new World(grid);
  const reports = robots.map(({ robot, instructions }) =>
    world.executeInstructions(robot, instructions),
  );

  return formatReports(reports);
}
