import { describe, expect, it } from 'vitest';
import { runRobots } from '../app.ts';
import { run } from './fixtures.ts';

describe('Movements', () => {
  it('should report final positions for the sample from the brief', () => {
    const input = '5 3\n1 1 E\nRFRFRFRF\n3 2 N\nFRRFLLFFRRFLL\n0 3 W\nLLFFFLFLFL';

    expect(runRobots(input)).toBe('1 1 E\n3 3 N LOST\n2 3 S');
  });

  it('should move left, top, right, and bottom', () => {
    const output = run('5 3', ['2 2 W', 'F'], ['2 2 N', 'F'], ['2 2 E', 'F'], ['2 2 S', 'F']);

    expect(output).toEqual(['1 2 W', '2 3 N', '3 2 E', '2 1 S']);
  });

  it('should turn left and right', () => {
    const turnsLeft = run(
      '5 3',
      ['2 2 N', 'L'],
      ['2 2 N', 'LL'],
      ['2 2 N', 'LLL'],
      ['2 2 N', 'LLLL'],
    );
    const turnsRight = run(
      '5 3',
      ['2 2 N', 'R'],
      ['2 2 N', 'RR'],
      ['2 2 N', 'RRR'],
      ['2 2 N', 'RRRR'],
    );

    expect(turnsLeft).toEqual(['2 2 W', '2 2 S', '2 2 E', '2 2 N']);
    expect(turnsRight).toEqual(['2 2 E', '2 2 S', '2 2 W', '2 2 N']);
  });

  it('should be able to pass through existing robot', () => {
    const output = run('5 3', ['1 1 N', 'F'], ['1 1 N', 'FF']);

    expect(output).toEqual(['1 2 N', '1 3 N']);
  });

  it('should be able to stay in the same position as other robot', () => {
    const output = run('5 3', ['1 1 N', 'F'], ['1 2 E', 'L'], ['0 2 E', 'F']);

    expect(output).toEqual(['1 2 N', '1 2 N', '1 2 E']);
  });
});
