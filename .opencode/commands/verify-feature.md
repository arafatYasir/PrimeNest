---
description: Independently review a feature
agent: plan
---

Review this feature: $ARGUMENTS

Read its specification and implementation plan.

Inspect the current implementation and Git diff.

Check:
- Functional correctness
- Architecture
- Type safety
- Error handling
- Unnecessary complexity
- Regression risks
- Completion status of all tasks in the task list

Update docs/specs/<feature>/tasks.md by marking reviewed tasks as completed with [x] or noting any incomplete items.

Do not modify application code.

Return actionable findings in severity order.
Do not claim verification that was not performed.
