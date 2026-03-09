# Login & Register — React + Spring Boot + PostgreSQL

Full-stack auth app: **React** (Vite) frontend, **Java Spring Boot** backend, **PostgreSQL** database. Clean Architecture, JWT auth, beautiful dark UI.

## Prerequisites

- **Node.js** 18+
- **Java 17** + Maven
- **PostgreSQL** 14+

## Database setup

1. Create a database:

```sql
CREATE DATABASE authdb;
```

2. In `backend/src/main/resources/application.yml` set your PostgreSQL credentials:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/authdb
    username: postgres
    password: YOUR_PASSWORD
```

Optional: set JWT secret for production:

```bash
# Windows PowerShell
$env:JWT_SECRET="your-long-secret-at-least-32-chars"
```

## Run backend

```bash
cd backend
mvn spring-boot:run
```

API: `http://localhost:8080`. Endpoints:

- `POST /api/auth/register` — body: `{ "email", "password", "displayName" }`
- `POST /api/auth/login` — body: `{ "email", "password" }`

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

App: `http://localhost:5173`. Vite proxies `/api` to the backend.

## Project structure

**Backend (Clean Architecture):**

- `domain` — `User` model, `UserRepository` and `TokenProvider` ports
- `application` — DTOs, `AuthService`, exceptions
- `infrastructure` — JPA entity, repository adapter, JWT, Security config
- `presentation` — `AuthController`, global exception handler

**Frontend:**

- `src/context/AuthContext.jsx` — auth state and persistence
- `src/api/auth.js` — register/login API calls
- `src/pages/Login.jsx`, `Register.jsx`, `Dashboard.jsx`
- `src/index.css` — dark theme, glassmorphism, Outfit font

## Flow

1. **Register**: email + password (min 8 chars) + display name → user saved in PostgreSQL, JWT returned.
2. **Login**: email + password → JWT returned.
3. Frontend stores JWT and user in `localStorage`, sends `Authorization: Bearer <token>` on protected requests.
4. Dashboard shows after login; Sign out clears token and redirects to login.
