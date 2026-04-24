# Component Diagram

```mermaid
graph TB
    subgraph "User Interface Layer"
        UI[React Frontend<br/>- Pages: Home, Login, Register, Events, etc.<br/>- Components: EventCard, NotificationDropdown, etc.<br/>- API Clients: auth.api.ts, events.api.ts, etc.<br/>- Contexts: AuthContext<br/>- Tech: TypeScript, Tailwind CSS, Vite, Leaflet]
    end

    subgraph "Application Layer"
        API[NestJS Backend<br/>- Modules: Auth, Users, Events, Tickets, Admin, Notifications, Email, Calendar, Categories<br/>- Guards: JWT Auth, Roles<br/>- DTOs: Login, Register, CreateEvent, etc.<br/>- Services: Business Logic<br/>- Controllers: REST Endpoints]
    end

    subgraph "Data Layer"
        DB[(PostgreSQL Database<br/>- Entities: User, Event, Ticket, Notification, Category<br/>- TypeORM for ORM<br/>- Seed Data)]
    end

    subgraph "External Services"
        EmailSvc[Email Service<br/>- Send confirmations & reminders<br/>- Integration via email module]
        CalendarSvc[Calendar Integration<br/>- Google Calendar API<br/>- Sync events]
        NotificationSvc[Notification Service<br/>- In-app notifications<br/>- Push notifications]
    end

    subgraph "Infrastructure"
        Docker[Docker Compose<br/>- Local dev: PostgreSQL + NestJS + Frontend]
        AWS[AWS Deployment<br/>- EC2: Backend<br/>- RDS: Database<br/>- ALB: Load Balancer<br/>- Auto Scaling]
    end

    UI --> API
    API --> DB
    API --> EmailSvc
    API --> CalendarSvc
    API --> NotificationSvc
    API --> Docker
    API --> AWS
    DB --> Docker
    DB --> AWS
```
