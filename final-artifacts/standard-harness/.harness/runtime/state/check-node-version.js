const requiredMajor = 24;
const actual = process.versions.node;
const actualMajor = Number.parseInt(actual.split('.')[0], 10);

if (!Number.isInteger(actualMajor) || actualMajor < requiredMajor) {
  process.stderr.write(
    `Standard Harness v2.x requires Node.js ${requiredMajor}+ for runtime/test execution; current Node.js is ${actual}.\n`
  );
  process.exit(1);
}

process.stdout.write(`Node.js runtime check passed: ${actual}\n`);
