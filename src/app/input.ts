import { checkIsRobotLine, parseInstructions, parseRobot, parseUpperRight } from './parser.ts';
import { Grid } from '../domains/grid.ts';
import type { Instruction } from '../domains/instruction.ts';
import type { Robot } from '../domains/robot.ts';
import { InputError } from '../utils/error.ts';

interface RobotInput {
  robot: Robot;
  instructions: Instruction[];
}

interface Input {
  grid: Grid;
  robots: RobotInput[];
}

interface Line {
  text: string;
  number: number;
}

export function readInput(text: string): Input {
  const lines = splitIntoLines(text);
  const gridIndex = findNextLine(lines, 0);
  const gridLine = lines[gridIndex];
  if (gridLine === undefined) {
    throw new InputError(1, 'the input is empty');
  }

  const grid = new Grid(parseUpperRight(gridLine.text, gridLine.number));
  const robots: RobotInput[] = [];
  let positionIndex = findNextLine(lines, gridIndex + 1);
  let positionLine = lines[positionIndex];

  while (positionLine !== undefined) {
    const robot = parseRobot(positionLine.text, positionLine.number);
    const isOnGrid = grid.checkContains(robot.position);
    if (!isOnGrid) {
      throw new InputError(positionLine.number, 'robot starts outside of the grid');
    }

    const instructionsLine = lines[positionIndex + 1];
    const isMissingInstructions =
      instructionsLine === undefined || checkIsRobotLine(instructionsLine.text);
    if (isMissingInstructions) {
      throw new InputError(positionLine.number, 'robot has no instructions line');
    }

    const instructions = parseInstructions(instructionsLine.text, instructionsLine.number);
    robots.push({ robot, instructions });
    positionIndex = findNextLine(lines, positionIndex + 2);
    positionLine = lines[positionIndex];
  }

  return { grid, robots };
}

function splitIntoLines(text: string): Line[] {
  const textWithoutFinalNewline = text.endsWith('\n') ? text.slice(0, -1) : text;

  return textWithoutFinalNewline
    .split('\n')
    .map((line, index) => ({ text: line.trim(), number: index + 1 }));
}

function findNextLine(lines: Line[], startIndex: number): number {
  let index = startIndex;
  while (lines[index]?.text === '') {
    index += 1;
  }

  return index;
}
