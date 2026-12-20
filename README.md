# Martian Robots

Hi there!
Thank you for such an interesting task.

## Quickstart

You’ll need Node 26 or newer.

```bash
npm install
npm start -s < sample.txt
```

## Run tests

```bash
npm test
```

## Manual input

```bash
npm install
npm start -s
```

Press Ctrl+D to finish the input.

## How I approached the problem

1. I studied the requirements and thought about assumptions and edge cases
2. Set up the project: TypeScript, formatter, linters, AGENTS.md
3. Defined the high-level interface, classes and methods without implementation. I used the same terms as the requirements.
4. Wrote the test case titles by hand. It gives me better control over the code.
5. Finished the test cases with Claude Code and checked every one of them against the requirements
6. Implemented the code with Claude Code. I reviewed every change and changed the design along the way
7. Used Claude Code for QA: independent reviews for bugs, edge cases and clarity

## How the code is organised

- `domains` - domain entities and logic
- `app` - everything specific to this CLI app: user input, validation, output
- `utils` - utilities (only errors in our case)
- `tests` - all tests are here
- `config.ts` - the limits from the requirements
- `cli.ts` - the CLI entry point
- `app.ts` - the app’s entry point

## My assumptions

1. **Input validation.** We fail fast on wrong input, before any robot starts moving:
   1. When there is a typo (a different letter or symbol), it’s likely that the user meant something else, and just executing it can lead to unexpected behavior
   2. Failing at runtime, halfway through, just because the input was wrong is a bad experience: robots can get stuck halfway
   3. We trim extra whitespace, as typos are less likely here and it improves the UX

2. **Any out-of-bounds coordinate in the input is an error.** The requirements set the maximum (50) and the lower-left corner (0, 0), so a value above 50 or below 0 is outside of any grid.

3. **We allow two robots to share the same point in v1.** As we don’t have real-world context or user scenarios, I can’t just make up a new requirement with a high level of confidence. Usually, I try to collect the facts first, discuss them with a Product Manager, and only then define the requirement.

4. **A scent belongs to a grid point, not to a point + direction.** The requirements say the scent “prohibits future robots from dropping off the world at the same grid point”, so a robot standing on a scented corner is safe on both edges. Ideally, I’d check it with a Product Manager.

5. **Lowercase letters are an error**, like any unknown letter.

6. **The line right after a position is always that robot’s instructions.** It can be empty, and then the robot just stays where it started. Blank lines anywhere else are ignored.

7. **A grid without robots is fine**, we just print nothing.

8. **A lost robot reports the last position it had** on the grid and ignores the rest of its instructions. From the sample in the requirements: `3 3 N LOST`.

## Trade-offs

1. **We validate everything before any robot moves.**
   - Pros: no robot gets stuck halfway, and there’s never half an output
   - Cons: one bad line rejects the whole input, we only report the first error, and everything sits in memory until the end

2. **I test through the public interface, not class by class.**
   - Pros: the tests read like the requirements and survive refactoring
   - Cons: when one fails, it points less precisely at the cause

## Adding a new instruction

Let’s say we want `B` for a step back:

1. Add the letter to the `Instruction` type in `src/domains/instruction.ts`.
2. Add its case to `Robot.execute` in `src/domains/robot.ts`.
3. Add the letter to `INSTRUCTION_LETTERS` in `src/app/parser.ts`.

Since our checks over `Instruction` are exhaustive, the type check won’t pass until steps 2 and 3 are done. And the rules for the edge of the grid and the scent live in one place: `World.executeInstructions`.

## What I would do with more time

- Report all input errors in one run. Right now we stop at the first one. Show them visually using ASCII.
- Challenge my own assumptions with a Product Manager and change the logic based on the final decision.
- Add an interactive replay for better debugging.
