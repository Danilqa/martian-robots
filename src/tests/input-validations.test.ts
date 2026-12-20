import { describe, expect, it } from 'vitest';
import { runRobots } from '../app.ts';
import { run } from './fixtures.ts';

describe('Input validations', () => {
  it('should show an error for unrecognised commands', () => {
    expect(() => run('5 3', ['1 1 E', 'RFX'])).toThrow('Line 3: unknown instruction "X"');
    expect(() => run('5 3', ['1 1 E', 'RF'], ['2 2 N', 'rf'])).toThrow(
      'Line 5: unknown instruction "r"',
    );
  });

  it('should show an error when there are 100 instructions or more', () => {
    expect(run('5 3', ['1 1 N', 'L'.repeat(99)])).toEqual(['1 1 E']);
    expect(() => run('5 3', ['1 1 N', 'L'.repeat(100)])).toThrow(
      'Line 3: 100 instructions, the maximum is 99',
    );
  });

  it('should show an error when coordinate is more than 50 or negative', () => {
    expect(() => run('51 3')).toThrow('Line 1: coordinate 51 is not between 0 and 50');
    expect(() => run('5 51')).toThrow('Line 1: coordinate 51 is not between 0 and 50');
    expect(() => run('5 -1')).toThrow('Line 1: coordinate -1 is not between 0 and 50');
    expect(() => run('5 3', ['-1 1 E', 'F'])).toThrow(
      'Line 2: coordinate -1 is not between 0 and 50',
    );
  });

  it('should show an error when robot starts outside of the grid', () => {
    expect(() => run('5 3', ['6 3 E', 'F'])).toThrow('Line 2: robot starts outside of the grid');
    expect(() => run('5 3', ['5 4 E', 'F'])).toThrow('Line 2: robot starts outside of the grid');
  });

  it('should show an error when a line is malformed or missing', () => {
    expect(() => runRobots('')).toThrow('Line 1: the input is empty');
    expect(() => run('5')).toThrow(
      'Line 1: expected the upper-right corner of the grid as "x y", got "5"',
    );
    expect(() => run('5 3 1')).toThrow(
      'Line 1: expected the upper-right corner of the grid as "x y", got "5 3 1"',
    );
    expect(() => run('5 3', ['1.5 1 E', 'F'])).toThrow(
      'Line 2: expected the robot position as "x y orientation", got "1.5 1 E"',
    );
    expect(() => run('5 3', ['1 1 E N', 'F'])).toThrow(
      'Line 2: expected the robot position as "x y orientation", got "1 1 E N"',
    );
    expect(() => run('5 3', ['1 1 X', 'F'])).toThrow('Line 2: unknown orientation "X"');
    expect(() => run('5 3', ['1 1 E', 'F'], ['2 2 N'])).toThrow(
      'Line 4: robot has no instructions line',
    );
    expect(() => runRobots('5 3\n1 1 E\n')).toThrow('Line 2: robot has no instructions line');
    expect(() => run('5 3', ['1 1 E'], ['2 2 N', 'F'])).toThrow(
      'Line 2: robot has no instructions line',
    );
  });

  it('should accept extra spaces, blank lines between robots, and Windows line endings', () => {
    const input = '\r\n 5   3 \r\n\r\n1\t1  E\r\n RFRFRFRF \r\n\r\n3 2 N\r\nFRRFLLFFRRFLL\r\n';

    expect(runRobots(input)).toBe('1 1 E\n3 3 N LOST');
    expect(() => runRobots('\n5 3\n\n1 1 E\nFX')).toThrow('Line 5: unknown instruction "X"');
  });

  it('should accept a grid without robots and a robot without instructions', () => {
    expect(runRobots('5 3')).toBe('');
    expect(run('5 3', ['1 1 E', ''], ['2 2 N', 'F'])).toEqual(['1 1 E', '2 3 N']);
  });
});
