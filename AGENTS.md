# AGENTS.md

Martian Robots, a TypeScript package with no runtime dependencies.

## Commands

```bash
npm install
npm start -s          # reads the input from stdin and prints the output
npm test              # vitest run
npm run test:watch    # vitest in watch mode
npm run validate      # format check, lint, typecheck and tests
```

npm and Node 26 or newer (`.nvmrc`). Exact versions only: `.npmrc` sets `save-exact`. Dependencies are dev dependencies only.

TypeScript comes as a pair: `typescript` is the TS 6 API that typescript-eslint needs, and `typescript7` is TS 7. Under npm, `.bin/tsc` links to TS 6, so `npm run typecheck` calls `node_modules/typescript7/bin/tsc` directly.

## Structure

- `src/cli.ts`: the command line. It reads stdin, calls `runRobots` and prints the output, or prints an `InputError` and exits with code 1.
- `src/app.ts`: the entry. `runRobots` takes the input text and returns the output text.
- `src/tests/`: the tests, one `*.test.ts` file for each `describe` group, and `fixtures.ts` with the `run` helper they share. `command-line.test.ts` runs `src/cli.ts` as a process.
- `sample.txt`: the sample input from the brief.
- `src/config.ts`: the limits from the brief, such as the largest coordinate and the most instructions for one robot.
- `src/app/`: `input.ts` reads the input line by line and decides which line is what: the line after a position is its instructions, even when empty, and other blank lines are skipped, and `output.ts` formats the output.
- `src/app/parser.ts`: all the parsing. It turns a line of text into a domain value or throws an `InputError` that names the line. Parsing never goes in `src/domains/`.
- `src/domains/`: the grid, position, orientation, instruction, robot, scented positions and world. `World` decides what happens when a robot would leave the grid, so a new instruction only adds a member to `Instruction`, a case to `Robot.execute` and a letter to `INSTRUCTION_LETTERS` in the parser. The type check fails until both are added.
- `src/utils/`: code that knows nothing about robots.

Every `.ts` file of `src`, tests aside, stays at 200 lines or fewer (`max-lines`).

## Code style

- Node runs the `.ts` files directly, so a relative import ends with `.ts`.
- File names are kebab-case. Object types are interfaces. No enums, no inline type literals and no type assertions. ESLint enforces these.
- A `switch` on a union names every member, and its `default` throws `ImpossibleCaseError`. ESLint checks the members.
- A function that returns a boolean is named `check<…>`, type guards too. Its result goes into an `is…` or `has…` variable.
- Tests are high level: each one gives `runRobots` an input text and checks the output text or the error. Only `command-line.test.ts` runs the program as a process. They sit in `describe` groups.
- A comment stays only when removing it is risky: without it, someone changing the code would likely break it in a way no type, lint rule or test catches, or would lose a fact the code cannot show. A kept comment is one `//` line stating that risk. Everything else is deleted: what the code does, JSDoc, history, TODOs and commented-out code.
