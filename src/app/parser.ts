import { MAX_COORDINATE, MAX_INSTRUCTIONS } from '../config.ts';
import type { Instruction } from '../domains/instruction.ts';
import type { Orientation } from '../domains/orientation.ts';
import type { Position } from '../domains/position.ts';
import { Robot } from '../domains/robot.ts';
import { InputError } from '../utils/error.ts';

const ORIENTATION_LETTERS: Record<Orientation, true> = { N: true, E: true, S: true, W: true };
const INSTRUCTION_LETTERS: Record<Instruction, true> = { L: true, R: true, F: true };

export function parseUpperRight(line: string, lineNumber: number): Position {
  const [xText = '', yText = '', ...extraParts] = line.split(/\s+/);
  const isWellFormed = checkIsInteger(xText) && checkIsInteger(yText) && extraParts.length === 0;
  if (!isWellFormed) {
    throw new InputError(
      lineNumber,
      `expected the upper-right corner of the grid as "x y", got "${line}"`,
    );
  }

  return parsePosition(xText, yText, lineNumber);
}

export function checkIsRobotLine(line: string): boolean {
  const [xText = '', yText = '', orientationText = '', ...extraParts] = line.split(/\s+/);

  return (
    checkIsInteger(xText) &&
    checkIsInteger(yText) &&
    orientationText !== '' &&
    extraParts.length === 0
  );
}

export function parseRobot(line: string, lineNumber: number): Robot {
  const isRobotLine = checkIsRobotLine(line);
  if (!isRobotLine) {
    throw new InputError(
      lineNumber,
      `expected the robot position as "x y orientation", got "${line}"`,
    );
  }

  const [xText = '', yText = '', orientationText = ''] = line.split(/\s+/);
  const isOrientation = checkIsOrientation(orientationText);
  if (!isOrientation) {
    throw new InputError(lineNumber, `unknown orientation "${orientationText}"`);
  }

  return new Robot(parsePosition(xText, yText, lineNumber), orientationText);
}

export function parseInstructions(line: string, lineNumber: number): Instruction[] {
  const instructions: Instruction[] = [];

  for (const letter of line) {
    const isInstruction = checkIsInstruction(letter);
    if (!isInstruction) {
      throw new InputError(lineNumber, `unknown instruction "${letter}"`);
    }

    instructions.push(letter);
  }

  if (instructions.length > MAX_INSTRUCTIONS) {
    throw new InputError(
      lineNumber,
      `${instructions.length} instructions, the maximum is ${MAX_INSTRUCTIONS}`,
    );
  }

  return instructions;
}

function parsePosition(xText: string, yText: string, lineNumber: number): Position {
  return { x: parseCoordinate(xText, lineNumber), y: parseCoordinate(yText, lineNumber) };
}

function parseCoordinate(text: string, lineNumber: number): number {
  const coordinate = Number(text);
  const isOnAnyGrid =
    Number.isInteger(coordinate) && coordinate >= 0 && coordinate <= MAX_COORDINATE;
  if (!isOnAnyGrid) {
    throw new InputError(lineNumber, `coordinate ${text} is not between 0 and ${MAX_COORDINATE}`);
  }

  return coordinate;
}

function checkIsInteger(text: string): boolean {
  return /^-?\d+$/.test(text);
}

function checkIsOrientation(text: string): text is Orientation {
  return Object.hasOwn(ORIENTATION_LETTERS, text);
}

function checkIsInstruction(letter: string): letter is Instruction {
  return Object.hasOwn(INSTRUCTION_LETTERS, letter);
}
