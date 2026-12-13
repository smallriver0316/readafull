---
name: test
description: Use when writing or running tests after an implementation or fix, or when repairing failing tests. Also use before finishing a feature, bug fix, or refactoring.
---

# Testing Guidelines

## Principles
- Tests are the specification. Never rewrite a test just to make it pass against the current implementation.
- When a test fails, first determine whether the implementation is wrong or the test's expected value is outdated. If you change an expected value, state the reason in your report.
- For bug fixes, write a test that reproduces the failure first, confirm it fails (red), and only then fix the code.

## Commands
Run from the repository root.

- All tests (current): `npm run infra:test`
  - The root `npm test` runs `infra:test` followed by `mobile:test`. While `mobile/` does not exist yet, the second half fails, so use `npm run infra:test` until `mobile/` is created.
- Single file: `cd infrastructure && npx jest test/<file>.test.ts`
- Type check: `npx tsc --noEmit -p infrastructure/tsconfig.json`
  - There is no `typecheck` npm script.
- Lint: `npm run lint`
  - ESLint 10 with the flat config in `eslint.config.mjs`, covering the TypeScript sources.
  - Fix violations in the code you touched. Do not add `eslint-disable` comments or loosen rules without approval.

## Steps
1. Find existing tests for the code you changed and match their style.
   - Infrastructure tests live in `infrastructure/test/*.test.ts` (Jest + ts-jest).
   - Mock AWS SDK calls (e.g. DynamoDB) with `aws-sdk-client-mock`. Follow `dynamo-service.test.ts`.
   - Test CDK stacks with `aws-cdk-lib/assertions`. Follow `auth-stack.test.ts`.
2. Add tests covering:
   - Normal cases (at least one per acceptance criterion)
   - Boundary and error cases (empty, null, upper limit, unauthorized, failure of an external call)
   - For a bug fix, the reproduction case
3. Run the affected tests, then the full test suite.
4. Pass type checking and linting as well (report any check you could not run as "not verified").
5. Report the results (commands run, pass/fail counts, tests added).

## When Tests Fail
- If the same fix does not work after 3 attempts, stop and report your hypothesis about the cause and what you tried.
- If you find a flaky test, do not hide it with `skip`. Report it and handle it as a separate task.
- Mock any test that depends on the network or an external API.
- CDK stack tests may print `aws-cdk-lib` deprecation warnings and stack traces. These are not failures. Judge pass/fail by the `Tests:` line at the end of the output.

## Do Not
- Delete tests, add `skip`, leave `only` in place, or loosen assertions (without approval).
- Silence lint with `eslint-disable` or by relaxing rules (without approval).
- Write hollow tests whose only purpose is raising the coverage number.
- Run tests that connect to real AWS resources or production data.
- Do refactoring that was not requested.

## Report Format
- Run: `npm run infra:test` → 42 passed / 0 failed
- Added: 3 error-case tests in `foo.test.ts`
- Not verified: (if any) what could not be run and why
