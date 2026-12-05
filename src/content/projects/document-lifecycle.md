---
title: Document lifecycle with the State pattern
result: A document workflow where each state is a class, users submit for moderation, admins publish or archive, and pytest checks every transition and guard.
summary: A small Python exercise in the State design pattern with role-based guards and a PlantUML state diagram.
category: cloud
period: 2026
role: Solo practice project
stack: [Python, pytest, PlantUML]
repo: https://github.com/rivindu02/Document-Life-cycle
cover: ../../assets/p/document-lifecycle.png
coverAlt: State diagram with Draft, Moderation, Published and Archived states and the admin and user transitions between them.
order: 50
---

- A user's publish moves a draft to moderation; an admin's publish makes it live.
- Admins can unpublish, archive from any state, and restore an archived document to draft.
- New states can be added without changing the `Document` class or the other states.
- Tests cover valid transitions, role guards and invalid operations.
