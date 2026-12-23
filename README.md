<img width="242" height="382" alt="image" src="https://github.com/user-attachments/assets/2ea01633-3205-4bb9-a616-959b8e95fb7c" /># EduManage — Student Management System

A Next.js student-management MVP with a PostgreSQL database and Prisma ORM.

## Features
- Dashboard summary cards
- Add, list, search, edit and delete student records
- Student name, email, department, academic year and status
- PostgreSQL persistence through Prisma
- Responsive layout for desktop and mobile

## Requirements
- Node.js 20+
- PostgreSQL 14+
- VS Code (recommended)

## Run locally
1. Clone the repository:
   `git clone https://github.com/arunkrishna1602-cloud/EuManage.git`
2. Open the folder in VS Code and install dependencies:
   `npm install`
3. Create a PostgreSQL database named `edumanage`.
4. Copy `.env.example` to `.env` and update the PostgreSQL username, password and port.
5. Create the database tables and Prisma client:
   `npx prisma generate`
   `npx prisma migrate dev --name init`
6. Start the application:
   `npm run dev`
7. Open http://localhost:3001.

## Environment
Set `DATABASE_URL` in `.env`, for example:
`postgresql://postgres:YOUR_PASSWORD@localhost:5432/edumanage?schema=public`

Never commit your real database password or the `.env` file.

## API
- `GET /api/students` — list students
- `POST /api/students` — create a student
- `PUT /api/students/:id` — update a student
- `DELETE /api/students/:id` — delete a student

## Current scope
This commit implements the student directory and its database-backed CRUD workflow. Teacher management, attendance, examinations, fees, authentication and role-specific dashboards are planned extensions and are not yet implemented.
