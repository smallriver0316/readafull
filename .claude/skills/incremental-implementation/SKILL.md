---
name: incremental-implementation
description: Delivers changes incrementally in thin, verifiable slices. Use when implementing any feature or change that touches more than one file, or when picking up the next task from a plan. Use when rolling a change out behind a feature flag, when you're about to write a large amount of code at once, or when a task feels too big to land in one step.
---

# Incremental Implementation

## Instructions

Build in thin vertical slices - implement one piece of functionality, test it, then expand. Avoid implementing an entire feature in one go. Each increment should leave the system in a working, testable state. This is the execution discipline that makes large feature manageable and reduces the risk of introducing bugs.

## When to Use

- Implementing any multi-file change
- Building a new feature from a task breakdown
- Refactoring existing code
- Any time you're tempted to write more than ~100 lines before testing or committing

**When NOT to Use**: For small, single-file changes, or when the change is trivial and can be implemented in one step.

## Steps

1. **Break down the task**: Identify the smallest piece of functionality that can be implemented and tested independently.
2. **Implement the increment**: Write the code for the identified piece of functionality.
3. **Test the increment**: Ensure the implemented code works as expected and doesn't introduce any regressions. Follow the `test` skill for how to write and run tests in this project.
4. **Commit the increment**: Save the increment to version control as one atomic commit on the feature branch, following the commit message convention and the commit/push/PR procedure in `.claude/rules/workflow.md`. Never commit on `main`.
5. **Repeat**: Continue breaking down the task and implementing increments until the entire feature is complete.

## Slicing Strategy

### Vertical Slices (Preferable)

Build one complete path through the stack:

```
Slice 1: Create a task (DB + API + basic UI)
    → Tests pass, user can create a task via the UI

Slice 2: List tasks (query + API + UI)
    → Tests pass, user can see their tasks

Slice 3: Edit a task (update + API + UI)
    → Tests pass, user can modify tasks

Slice 4: Delete a task (delete + API + UI + confirmation)
    → Tests pass, full CRUD complete
```

Each slice should be independently testable and leave the system in a working state.

### Contract-First Slicing

When backend and frontend need to be developed in parallel, define the API contract first. Then implement the backend and frontend in separate increments that adhere to the contract.

```
Slice 0: Define the API contract (types, interfaces, OpenAPI spec)
Slice 1a: Implement backend against the contract + API tests
Slice 1b: Implement frontend against mock data matching the contract
Slice 2: Integrate and test end-to-end
```

### Risk-First Slicing

When a change has high risk or uncertainty, implement the risky part first to validate assumptions before investing in the rest of the feature.

```
Slice 1: Prove the WebSocket connection works (highest risk)
Slice 2: Build real-time task updates on the proven connection
Slice 3: Add offline support and reconnection
```

## Implementation Rules

### Rule 0: Simplicity First

Before writing any code, consider if the change can be simplified or avoided. If a simpler solution exists, implement that instead.

After implementing a slice, review the code against the following rules:

- Can the code be simplified further?
- Are these abstractions necessary, or can they be removed?
- Would a staff engineer look at this and say "this is too complex for what it does"? If so, simplify it.
- Am I building for hypothetical future requirements, or just what is needed now? Avoid over-engineering.

```
SIMPLICITY CHECK:
✗ Generic EventBus with middleware pipeline for one notification
✓ Simple function call

✗ Abstract factory pattern for two similar components
✓ Two straightforward components with shared utilities

✗ Config-driven form builder for three forms
✓ Three form components
```

Three similar lines of code is better than a premature abstraction. Implement the simplest solution that works, and refactor later if needed.

### Rule 0.5: Scope Discipline

Touch only what is necessary for the current increment. Avoid making unrelated changes, even if they seem like improvements. This keeps each increment small, focused, and easier to review.

Do NOT:
- "Cleanup" unrelated code while implementing a feature
- Refactor unrelated modules or files
- Remove comments you don't fully understand
- Add unrelated features or enhancements
- Modernize syntax in files you're only reading

If you find something that needs to be changed but is outside the scope of the current increment, note it - don't fix it.

```
NOTICED BUT NOT TOUCHING:
- src/utils/format.ts has an unused import (unrelated to this task)
- The auth middleware could use better error messages (separate task)
→ Want me to create tasks for these?
```

### Rule 1: One Thing at a Time

Each increment should implement one piece of functionality. Avoid implementing multiple features or changes in a single increment. This makes it easier to test, review, and understand the changes.

**BAD**: One commit that adds a new component, refactors an existing one, and updates the build configuration.

**GOOD**: Three separate commits: one for the new component, one for the refactor, and one for the build configuration update.

### Rule 2: Keep It Compilable

After each increment, the codebase should compile and pass all tests. Avoid leaving the code in a broken state, even temporarily. This ensures that each increment is verifiable and reduces the risk of introducing bugs.

### Rule 3: Feature Flags for Incomplete Features

If a feature is not yet complete, wrap it in a feature flag to prevent it from being used in production. This allows you to merge incomplete features without affecting users:

```typescript
// Feature flag for work-in-progress
const ENABLE_TASK_SHARING = process.env.FEATURE_TASK_SHARING === 'true';

if (ENABLE_TASK_SHARING) {
  // New sharing UI
}
```

This lets you merge code early, test it in isolation, and gradually roll out the feature when it's ready.

### Rule 4: Safe Defaults

New code should have safe defaults that do not introduce risk or break existing functionality. Avoid changing default behavior unless absolutely necessary, and ensure that any new features are opt-in until they are fully tested and stable.

```typescript
// Safe: disabled by default, opt-in
export function createTask(data: TaskInput, options?: { notify?: boolean }) {
  const shouldNotify = options?.notify ?? false;
  // ...
}
```

### Rule 5: Rollback-Friendly Design

Each increment should be independently revertable:
- Additive changes are preferred over destructive ones.
- Modifications to existing code should be minimal and focused.
- Database migrations should have corresponding rollback scripts or be designed to be backward compatible.
- Avoid deleting something in one commit and replacing it in the same commit - separate the deletion and addition into different increments to make it easier to revert if needed.
