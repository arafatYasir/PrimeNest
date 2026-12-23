---
description: Create or improve a feature specification
agent: build
---

Act as a senior product-minded software engineer.

Feature: $ARGUMENTS

Read `AGENTS.md` and inspect only the relevant parts of the existing project.

Create a specification under `docs/specs/<feature>/spec.md`, if the file already exists ask for approval of your suggested version of specification before modifying `spec.md`.

Include:
- Objective
- Scope and non-goals
- Functional requirements
- Edge cases
- Data requirements
- API contracts where applicable
- Security constraints
- Acceptance criteria

Do not implement code.

Identify ambiguous requirements and ask me to resolve important decisions before finalizing.