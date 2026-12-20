import { runRobots } from '../app.ts';

export function run(grid: string, ...robots: string[][]): string[] {
  return runRobots([grid, ...robots.flat()].join('\n')).split('\n');
}
