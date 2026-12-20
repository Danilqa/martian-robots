import type { RobotReport } from '../domains/world.ts';

export function formatReports(reports: RobotReport[]): string {
  return reports.map(formatReport).join('\n');
}

function formatReport({ robot, isLost }: RobotReport): string {
  const line = `${robot.position.x} ${robot.position.y} ${robot.orientation}`;

  return isLost ? `${line} LOST` : line;
}
