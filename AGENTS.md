# AGENTS.md

This file provides guidance to LLM coding assistants (such as Claude Code, AWS Kiro, Google Gemini, OpenAI Codex, etc) when working with code in this repository.

## Project Overview

Readafull is a cloud-native mobile application designed to improve English speaking skills for Japanese learners through AI-powered reading practice and pronunciation support.

The project details are written as documentation in .kiro/specs/readafull-mvp and .kiro/steering.
Especially for product's overview, refer to [.kiro/steering/product.md](.kiro/steering/product.md).
For the technology stack, refer to [.kiro/steering/tech.md](.kiro/steering/tech.md).
Those are based on [.kiro/specs/readafull-mvp/requirements.md](.kiro/specs/readafull-mvp/requirements.md).

It is necessary to read these documents to understand this project before supporting the development.

## Architecture Overview

Refer to [.kiro/steering/structure.md](.kiro/steering/structure.md).

For the details of the product design, refer to [.kiro/specs/readafull-mvp/design_aws.md](.kiro/specs/readafull-mvp/design_aws.md).

## Development Notes

On the development process, we follow the steps written in [.kiro/specs/readafull-mvp/tasks.md](.kiro/specs/readafull-mvp/tasks.md).

The branch/PR workflow, commit message convention, and the list of available skills and agents are in [.claude/rules/workflow.md](.claude/rules/workflow.md). It applies to every agent, despite its location. Skills are in `.claude/skills/`. External skills installed with the `skills` CLI (currently `aws-well-architected-review`) are not committed: they are pinned in `skills-lock.json`, so after cloning restore them with `npx skills install --frozen-lockfile -a claude-code -y`.
