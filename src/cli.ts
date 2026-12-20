import { text } from 'node:stream/consumers';
import { runRobots } from './app.ts';
import { InputError } from './utils/error.ts';

const input = await text(process.stdin);

try {
  const output = runRobots(input);
  if (output !== '') {
    console.log(output);
  }
} catch (error) {
  if (!(error instanceof InputError)) {
    throw error;
  }

  console.error(error.message);
  process.exitCode = 1;
}
