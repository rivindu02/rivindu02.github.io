---
title: School management API
result: A layered TypeScript REST API for students, teachers and courses, with JWT login, admin-only writes and Swagger docs, run with Docker Compose.
summary: Controllers, services and repositories over MongoDB. Enrolment and course assignment endpoints for students and teachers. Deployed on AWS by the Terraform project below.
category: cloud
period: 2025
role: Solo project
stack: [TypeScript, Node.js, Express, MongoDB, JWT, Swagger, Docker]
repo: https://github.com/rivindu02/School-Management-API
links:
  - label: AWS deployment
    href: /projects/private-server-tf
order: 36
---

- **Auth:** register, login and profile, with JWT tokens and `admin` and `user` roles.
- **Resources:** CRUD for students, teachers and courses; create and delete are admin-only.
- **Relations:** enrol a student in a course, assign a teacher, and remove either.
- **Docs:** Swagger UI at `/api-docs`.
