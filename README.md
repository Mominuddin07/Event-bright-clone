# EventHub - Event Management Platform

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/SqD__rNs)

A full-stack event management platform built with NestJS, React, TypeScript, and PostgreSQL. Users can discover events, purchase tickets, and organizers can create and manage events.

## Agile and Scrum Artifacts

The following documents describe our team's Scrum process, sprint planning, burndown tracking, weekly progress updates, and XP core values followed throughout the project.

- [Weekly Scrum Report](https://github.com/gopinathsjsu/team-project-algocrew/blob/main/docs/EventHub_Weekly_Scrum_Report.pdf)
- [Scrum Backlog & Burndown Chart](https://github.com/gopinathsjsu/team-project-algocrew/blob/main/docs/Scrum%20Backlog%20%26%20Burndown%20Chart.pdf)
- [Task Board](https://github.com/gopinathsjsu/team-project-algocrew/blob/main/docs/EventHub%20Task%20Board.pdf)
- [XP Core Values](https://github.com/gopinathsjsu/team-project-algocrew/blob/main/docs/XP_Core_Values.pdf)

## Team

**Team Name:** Algocrew

### Team Members & Contributions

| Member | Contributions |
|--------|---------------|
| **Mohammed Mominuddin** | React UI components and pages (home, events, attendee/organizer dashboards), Tailwind CSS responsive design, Leaflet interactive maps integration, Calendar page with ICS download, React Router navigation |
| **Shreram Palanisamy** | NestJS REST API architecture, JWT authentication with role-based access control (Attendee/Organizer/Admin), TypeORM entities and database schema, ticket booking system with capacity enforcement, admin event approval/rejection workflow, Docker and Docker Compose configuration |
| **Sankalp Wahane** | Notifications service, Email service, Calendar/ICS integration (backend), AWS EC2 deployment, RDS PostgreSQL setup, load balancer and auto-scaling configuration |

### Project Resources

- **Project Journal (Weekly Scrum Reports):** [EventHub Weekly Scrum Report](https://github.com/gopinathsjsu/team-project-algocrew/blob/main/docs/EventHub_Weekly_Scrum_Report.pdf)
- **Scrum Backlog & Burndown Chart:** [Google Sheets](https://docs.google.com/spreadsheets/d/1-VcTvSMivvLKzZrT_9lE_-iNG4jPJcTyIlp6mt5sc1U/edit?usp=sharing)

## Features

### For Attendees
- Browse and search events by category, date, and location
- View event details with interactive maps
- Purchase tickets for paid events
- Register for free events
- View personal event calendar
- Receive notifications about events
- Manage profile and ticket history

### For Organizers
- Create and manage events
- Set event capacity and pricing
- View attendee lists and manage registrations
- Track event performance
- Edit event details

### For Admins
- Approve/reject event submissions
- Manage users and events
- View platform statistics
- Seed database with categories

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Leaflet** for interactive maps
- **React Hot Toast** for notifications
- **Axios** for API calls
- **Date-fns** for date handling

### Backend
- **NestJS** with TypeScript
- **TypeORM** with PostgreSQL
- **JWT** for authentication
- **bcrypt** for password hashing
- **class-validator** for validation

### Infrastructure
- **Docker** & Docker Compose for local development
- **PostgreSQL** database
- **AWS EC2** & RDS (planned for deployment)

## Project Structure

```
├── backend/                 # NestJS API server
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── events/         # Event CRUD operations
│   │   ├── tickets/        # Ticket booking system
│   │   ├── notifications/  # Notification system
│   │   ├── email/          # Email service
│   │   ├── calendar/       # Calendar integration
│   │   └── common/         # Shared utilities
│   └── test/
├── frontend/                # React SPA
│   ├── src/
│   │   ├── api/            # API client functions
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── types/          # TypeScript type definitions
│   └── public/
└── docker-compose.yml       # Local development setup
```

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eventhub
   ```

2. **Start the development environment**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - PostgreSQL database on port 5432
   - NestJS backend on port 3000
   - React frontend on port 5173

3. **Install dependencies** (if running without Docker)
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

4. **Run the applications**
   ```bash
   # Backend (if not using Docker)
   cd backend
   npm run start:dev

   # Frontend (if not using Docker)
   cd frontend
   npm run dev
   ```

5. **Seed the database** (run once)
   - Visit `http://localhost:5173`
   - Login as admin: `admin@eventhub.com` / `admin123`
   - Go to Admin Dashboard and click "Seed Categories"

### Demo Accounts

- **Admin**: admin@eventhub.com / admin123
- **Organizer**: Create account with "Host Events" option
- **Attendee**: Create account with "Attend Events" option

## API Documentation

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user info

### Events Endpoints
- `GET /events` - List events with filters
- `GET /events/:id` - Get event details
- `POST /events` - Create event (organizer only)
- `PATCH /events/:id` - Update event (organizer only)
- `DELETE /events/:id` - Delete event (organizer only)

### Tickets Endpoints
- `GET /tickets/my` - Get user's tickets
- `POST /tickets/register` - Register for event
- `PATCH /tickets/:id/cancel` - Cancel registration

### Admin Endpoints
- `GET /admin/stats` - Get platform statistics
- `GET /admin/events` - List all events
- `GET /admin/users` - List all users
- `PATCH /admin/events/:id/approve` - Approve event
- `PATCH /admin/events/:id/reject` - Reject event

## Team Members

- **Mominuddin07** - Frontend Developer (React, TypeScript, Tailwind CSS)
- **shreramsp** - Backend Developer (NestJS, TypeORM, PostgreSQL, AWS)
- **Sankalp** - Backend Services (Notifications, Email, Calendar, AWS Deployment)


## Deployment

The application will be deployed to AWS with:
- **EC2** instances for backend/frontend
- **RDS PostgreSQL** for database
- **Load Balancer** for scaling
- **Auto Scaling Groups** for high availability

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Test thoroughly
4. Create a pull request with detailed description
5. Wait for code review and approval

## License

This project is part of CMPE202 coursework at San Jose State University.
