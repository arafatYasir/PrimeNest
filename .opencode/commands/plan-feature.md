---
description: Plan implementation of an approved feature
agent: build
---

Feature: $ARGUMENTS

Read:
- AGENTS.md
- The relevant approved specification
- Relevant existing source files

Create a detailed but concise implementation plan.

Include:
- Architecture
- Files affected
- Dependencies
- Data flow
- API contracts
- Ordered implementation tasks
- Verification criteria

Identify risks and assumptions.

Do not modify application code.

Save the plan in `docs/specs/<feature>/design.md` and implementation tasks in `docs/specs/<feature>/tasks.md`, using the existing feature name.
Ask for approval before implementation.