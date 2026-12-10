<img width="942" height="489" alt="image" src="https://github.com/user-attachments/assets/546c7228-8c52-4154-9658-0e5b881217db" />

# Office Dashboard

A role-based office dashboard application built with React, Node.js, Express, and PostgreSQL.

## Features

- **Authentication:** Secure login using Argon2id password hashing and JWT.
- **Dashboard:** Summary cards, charts, and records with office-based data access.
- **Component Library:** Showcase of reusable UI components.
- **User Management:** Create, update, activate, deactivate, and delete users.
- **Role-Based Access Control (RBAC):** Restricts features based on user permissions.
- **Office Data Isolation:** PostgreSQL Row-Level Security (RLS) restricts access to office-specific records.
- **Responsive Layout:** Dashboard layout with responsive sidebar and header.
- **Lazy Loading:** Loads application pages on demand to reduce initial loading overhead.
- **Reusable UI Components:** Shared Button, Input, Card, and Badge components.

## Technology Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router DOM, Axios, React Hook Form, Zod, Chart.js.
- **Backend:** Node.js, Express, PostgreSQL, JSON Web Token (JWT), Argon2, Zod, pg.
- **Development Tools:** Docker Compose, Postman, Git, AI Tools.

## Roles and Permissions

- **Superadmin:** Full access to dashboard charts, records/table, component library, and user management across all offices.
- **Jakarta User:** Access to dashboard charts for Jakarta office only.
- **Surabaya User:** Access to dashboard records/table for Surabaya office only.
- **Manager:** Access to dashboard charts, records/table, and component library across all offices.

## Getting Started

### Prerequisites

- Node.js and npm
- Docker Desktop with Docker Compose
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/zaqihdyt13/office-dashboard.git
cd office-dashboard
```

### 2. Configure Environment Variables

Create the required `.env` files from the provided examples:

```bash
cp .env.example .env
cp api/.env.example api/.env
```

Configure the following credentials:

- `POSTGRES_PASSWORD`: Password for the PostgreSQL administrator.
- `DB_PASSWORD`: Password for the application database user (`office_app`).
- `DB_ADMIN_PASSWORD`: Must match `POSTGRES_PASSWORD`.
- `JWT_SECRET`: A randomly generated secret used for JWT authentication.

Generate a random JWT secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Use the generated value for `JWT_SECRET` in `api/.env`.

Make sure `POSTGRES_PORT` in the root `.env` matches `DB_PORT` in `api/.env`.

### 3. Start the Database

Start PostgreSQL using Docker Compose:

```bash
docker compose up -d
```

### 4. Install Dependencies

Install backend dependencies:

```bash
cd api
npm install
```

Install frontend dependencies in a separate terminal:

```bash
cd web
npm install
```

### 5. Initialize the Database

From the `api` directory, run:

```bash
npm run db:setup
```

This initializes the database schema, permissions, application database role, and demo data.

### 6. Run the Application

Start the backend:

```bash
cd api
npm run dev
```

Start the frontend in another terminal:

```bash
cd web
npm run dev
```

## Demo Accounts

- **Superadmin:** [admin@example.com](mailto\:admin@example.com) / Admin123!
- **Jakarta User:** [jakarta@example.com](mailto\:jakarta@example.com) / Jakarta123!
- **Surabaya User:** [surabaya@example.com](mailto\:surabaya@example.com) / Surabaya123!
- **Manager:** [manager@example.com](mailto\:manager@example.com) / Manager123!

## Technical Limitations

- **Basic UI Design:** The interface focuses on functionality and responsiveness. Further visual refinement is possible.
- No Refresh Token: The authentication system currently uses access tokens without a refresh token mechanism.
- Client-Side Logout: Logout is currently handled on the frontend by clearing the authentication state without calling a backend logout endpoint.
- **No Toast Notifications:** User feedback currently relies on basic messages and dialogs rather than a dedicated toast notification system.
- **No ORM:** The backend uses `pg` with raw SQL queries to maintain direct control over database operations and avoid additional ORM abstraction and dependencies. This requires queries and database changes to be managed explicitly.
- **Static Component Library Metadata:** Component names, categories, and descriptions are defined in the backend service rather than stored in the database.
- **No Automated Tests:** Feature verification has been performed manually through Postman and browser testing. Automated unit and integration tests have not been implemented.
- **Limited Error Feedback:** Error handling is implemented, but user-facing feedback and centralized error presentation could be improved.

