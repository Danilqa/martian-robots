import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const COMMAND_LINE_PATH = fileURLToPath(new URL('../cli.ts', import.meta.url));
const SAMPLE_PATH = fileURLToPath(new URL('../../sample.txt', import.meta.url));

function runCommandLine(input: string) {
  return spawnSync(process.execPath, [COMMAND_LINE_PATH], { input, encoding: 'utf8' });
}

describe('Command line', () => {
  it('should print the final positions for the sample file', () => {
    const result = runCommandLine(readFileSync(SAMPLE_PATH, 'utf8'));

    expect(result.stdout).toBe('1 1 E\n3 3 N LOST\n2 3 S\n');
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
  });

  it('should print only the error and fail when the input is invalid', () => {
    const result = runCommandLine('5 3\n1 1 E\nRFRFRFRF\n3 2 N\nFRX\n');

    expect(result.stdout).toBe('');
    expect(result.stderr).toBe('Line 5: unknown instruction "X"\n');
    expect(result.status).toBe(1);
  });
});
