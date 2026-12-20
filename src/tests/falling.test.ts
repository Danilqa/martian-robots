import { describe, expect, it } from 'vitest';
import { run } from './fixtures.ts';

describe('Falling', () => {
  it('should fall when moved outside of the left, top, right, and bottom boundaries', () => {
    const output = run('3 2', ['0 1 W', 'F'], ['1 2 N', 'F'], ['3 1 E', 'F'], ['1 0 S', 'F']);

    expect(output).toEqual(['0 1 W LOST', '1 2 N LOST', '3 1 E LOST', '1 0 S LOST']);
  });

  it('should fall from the smallest and the largest grid', () => {
    expect(run('0 0', ['0 0 E', 'F'])).toEqual(['0 0 E LOST']);
    expect(run('50 50', ['50 50 N', 'F'])).toEqual(['50 50 N LOST']);
  });

  it('should stop following instructions after falling', () => {
    const output = run('5 3', ['0 0 S', 'FRF']);

    expect(output).toEqual(['0 0 S LOST']);
  });

  it('should skip move when located on the scent and avoid falling', () => {
    const output = run('5 3', ['3 3 N', 'F'], ['3 3 N', 'F']);

    expect(output).toEqual(['3 3 N LOST', '3 3 N']);
  });

  it('should skip multiple moves when located on the scent and avoid falling', () => {
    const output = run('5 3', ['3 3 N', 'F'], ['3 3 N', 'FFFRF']);

    expect(output).toEqual(['3 3 N LOST', '4 3 E']);
  });

  it('should skip move off any edge of the grid when located on the scent', () => {
    const output = run('5 3', ['5 3 N', 'F'], ['5 3 E', 'F']);

    expect(output).toEqual(['5 3 N LOST', '5 3 E']);
  });

  it('should fall from a point without scent after skipping a move on the scent', () => {
    const output = run('5 3', ['3 3 N', 'F'], ['3 3 N', 'FRFFF'], ['3 3 N', 'FRFFF']);

    expect(output).toEqual(['3 3 N LOST', '5 3 E LOST', '5 3 E']);
  });
});
