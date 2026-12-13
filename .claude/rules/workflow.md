# Development Workflow

On the development process, we follow the steps written in [.kiro/specs/readafull-mvp/tasks.md](../../.kiro/specs/readafull-mvp/tasks.md).

## Git Workflow

This project follows a branch-based workflow:

1. **Create a feature branch** - For each task, create a new branch from `main`
   - Branch naming convention: `feature/task-description` or `fix/bug-description`
   - Example: `feature/add-pronunciation-api`, `fix/auth-redirect-issue`

2. **Develop on the feature branch** - Make all changes in the feature branch
   - Implement in thin slices (use the `incremental-implementation` skill for multi-file changes)
   - Keep commits atomic and well-described (see Commit Messages below)
   - Write and run tests as you go (use the `test` skill)

3. **Create a Pull Request** - When the task is complete
   - Provide a clear description of changes
   - Include test results and verification steps
   - Reference related issues or tasks

4. **Review and Test** - Ensure quality before merging
   - Code review using the `code-review` skill (required)
   - Run all relevant tests, type check and lint as described in the `test` skill
   - Verify functionality in the target environment

5. **Operation Check** - Deploy to a development environment for final verification
   - Deploy the feature branch to a development environment as described in CLAUDE.local.md
   - Ensure the feature works as expected in a real environment
   - Address any issues found during testing
   - After successful verification, destroy the development environment

6. **Merge to main** - After approval
   - Merge the PR into `main` branch
   - Delete the feature branch after successful merge

## Commit Messages

Follow Conventional Commits, as the recent history does:

```
<type>(<scope>): <summary in imperative mood>
```

- `type`: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`
- `scope`: the area touched, e.g. `auth`, `data`, `infra`, `mobile`
- Examples: `feat(data): add DynamoDB single-table data access layer`, `refactor(data): make text content model language-pair aware`
- Explain the "why" in the body when it is not obvious from the diff.

## Commits, Push and Pull Requests

Once a task is assigned, the agent carries it through to an open PR without asking again at each step. `.claude/settings.json` pre-approves the commands involved.

1. On `main`, run `git pull --ff-only` and create the feature branch (`git checkout -b feature/...`). Never commit on `main`.
2. Commit each finished increment on the feature branch. Stage explicit file paths (`git add path1 path2`). `git add -A` and `git add .` are blocked so unrelated working-tree changes are never swept in. Leave unrelated changes alone and mention them in the report.
3. Before pushing, run tests, type check and lint (`test` skill) and the `code-review` skill. Do not push while any of them fails.
4. Push with `git push -u origin <branch>`. Pushing to `main` and force-pushing are blocked, and `git commit --amend` asks first.
5. Open the PR with `gh pr create --base main` using the template below, then report the PR URL.
6. Merging stays with the user: `gh pr merge` asks first. Deploy and destroy commands also ask first.

PR description template:

- **Summary**: why the change is needed
- **Changes**: what changed, grouped by area
- **Testing**: commands run and pass/fail counts
- **Follow-ups**: anything deliberately left out of scope

Reference the related task number from `tasks.md` in the Summary.

## Skills and Agents

Skills live in `.claude/skills/`. `aws-well-architected-review` is not committed: it is pinned in `skills-lock.json`, installed under `.agents/skills/` and linked into `.claude/skills/`. After cloning, restore it with `npx skills install --frozen-lockfile -a claude-code -y`. The two agents in `.claude/agents/` came with an external AWS tooling install. They are git-ignored (local-only, because they embed machine-specific memory paths) and optional, so do not rely on them being present in a fresh clone. Their tools are limited to `Bash, Grep, Glob, Read`.

| Name | Kind | Origin | Use when |
|---|---|---|---|
| `incremental-implementation` | skill | external (source not recorded) | Implementing a multi-file change or the next task from `tasks.md` |
| `test` | skill | project | Writing/running tests, fixing failures, before finishing any change |
| `code-review` | skill | project | Standard review of a PR or working diff. Required in Review and Test (step 4) |
| `aws-cdk` | skill | external (source not recorded) | Writing or changing CDK stacks under `infrastructure/` |
| `aws-well-architected-review` | skill | external (`aws/agent-toolkit-for-aws`), restored from `skills-lock.json` | On-demand architecture review, e.g. before production (Tasks 17-18). Not part of the per-PR flow |
| `code-quality-reviewer` | agent | external, local-only | Optional deeper, bug-focused second opinion on a diff, after `code-review` |
| `code-improvement-advisor` | agent | external, local-only | Optional readability/performance suggestions for specific files |

## Working with Claude Code

When assisting with this project:

1. **Always read the relevant documentation first** - Use the Read tool to review the project documentation files referenced in CLAUDE.md before making changes
2. **Use the Explore agent for codebase understanding** - When you need to understand the project structure or find specific implementations, use the Agent tool with subagent_type=Explore
3. **Plan before implementing** - For non-trivial features, use EnterPlanMode to design the approach and get user approval
4. **Create a feature branch** - Before starting work on a task, create a new branch from `main` using the naming convention described in Git Workflow
5. **Track your work** - Use TaskCreate to manage tasks and keep the user informed of progress
6. **Follow the existing patterns** - Review similar implementations in the codebase before adding new features
7. **Test your changes** - Run relevant tests after making modifications, following the `test` skill
8. **Keep commits focused** - When creating commits, ensure they are atomic and well-described
9. **Create a Pull Request** - When the task is complete, create a PR with a clear description and test results for review
