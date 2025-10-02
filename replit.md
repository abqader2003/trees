# Family Tree Application

## Overview
This is a family tree web application built with React, TypeScript, Express, and PostgreSQL. The application allows users to view a family tree visualization, and authenticated users can manage family member data.

## Project Structure
- `client/` - React frontend with TypeScript and Vite
- `server/` - Express backend with TypeScript
- `shared/` - Shared TypeScript schemas and types
- `attached_assets/` - Static assets

## Technology Stack
- **Frontend**: React 18, TypeScript, Vite, TanStack Query, Wouter (routing)
- **Backend**: Express.js, TypeScript, Passport.js (authentication)
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: Radix UI, Tailwind CSS, Framer Motion
- **Visualization**: vis-network for family tree canvas

## Database Setup
The application uses PostgreSQL for data persistence. The database schema is managed with Drizzle ORM.

### Tables:
- `users` - Authentication data (username, password hash)
- `persons` - Family member data (names, relationships, bio, etc.)

### Initial Setup:
1. Database migrations are automatically applied via `npm run db:push`
2. Initial seed data is populated via `npx tsx server/seed.ts`
3. Default admin credentials:
   - Username: `admin`
   - Password: `asd123`

## Development

### Running the App
```bash
npm run dev
```
The application runs on port 5000 and includes both the frontend (via Vite dev server) and backend API.

### Database Management
```bash
# Push schema changes to database
npm run db:push

# Seed the database with initial data
npx tsx server/seed.ts
```

### Building for Production
```bash
npm run build
npm start
```

## Authentication & Authorization
- **Guest Users**: Can view the family tree (without sensitive data like WhatsApp numbers)
- **Authenticated Users**: Can view full details and edit their own profile
- **Admin Users**: Can create, update, and delete family members

### Default Accounts:
- Admin: `admin` / `asd123`
- User examples: `mohamed.s` / `123`, `sara.a` / `123`

## API Endpoints

### Authentication
- `POST /api/login` - Login with username/password
- `POST /api/logout` - Logout
- `GET /api/status` - Check authentication status

### Family Members
- `GET /api/persons` - Get all family members (public, sanitized for guests)
- `POST /api/persons` - Create new person (admin only)
- `PATCH /api/persons/:id` - Update person (admin or own profile)
- `DELETE /api/persons/:id` - Delete person (admin only)

### Admin Functions
- `GET /api/export` - Export family data as JSON (admin only)
- `POST /api/import` - Import family data (admin only, placeholder)
- `PATCH /api/change-password/:id` - Change any user's password (admin only)

## Recent Changes
- **2025-10-02**: Migrated from file-based storage to PostgreSQL database
- **2025-10-02**: Set up Replit environment with proper database configuration
- **2025-10-02**: Fixed API routing issue in queryClient
- **2025-10-02**: Configured deployment settings for VM deployment

## Deployment
The application is configured for VM deployment on Replit with:
- Build: `npm run build`
- Run: `npm start`
- Port: 5000 (required for Replit)
