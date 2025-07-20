# How to Run

mv .env.example .env
npm install
npm start

# How to Run Tests

npm test

# What Has Been Implemented

- Authentication and authorization using JWT (implemented with the Strategy pattern) [](src/permissions/PermissionContext.ts)
- Endpoints:
  - POST /api/auth/register
  - POST /api/auth/login
  - POST /api/topics
  - GET /api/topics
  - GET /api/topics/:id
  - PUT /api/topics/:id
  - DELETE /api/topics/:id
  - GET /api/topics/:id/version/:version (creates a new version when a topic is updated)
- Integration testing
- Unit testing

# Missing Implementation

- Retrieve a topic and all its subtopics recursively, given a topic ID.
- Implement a custom algorithm to find the shortest path between two topics in the topic hierarchy.
