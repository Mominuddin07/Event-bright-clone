# UI Wireframes

These are text-based wireframe representations for all screens in the Event Management System.

## Home Page
```
+-----------------------------+
|       Event Management      |
|         System              |
+-----------------------------+
| [Login] [Register]          |
+-----------------------------+
| Welcome to our platform!    |
| Discover and attend events. |
+-----------------------------+
| Featured Events:            |
| - Event 1                   |
| - Event 2                   |
+-----------------------------+
| Footer                      |
+-----------------------------+
```

## Login Page
```
+-----------------------------+
|         Login               |
+-----------------------------+
| Email: [input]              |
| Password: [input]           |
+-----------------------------+
| [Login Button]              |
+-----------------------------+
| Don't have account?         |
| [Register Link]             |
+-----------------------------+
```

## Register Page
```
+-----------------------------+
|       Register              |
+-----------------------------+
| Name: [input]               |
| Email: [input]              |
| Password: [input]           |
| Role: [dropdown: Attendee/Organizer] |
+-----------------------------+
| [Register Button]           |
+-----------------------------+
| Already have account?       |
| [Login Link]                |
+-----------------------------+
```

## Events Page
```
+-----------------------------+
|         Events              |
+-----------------------------+
| Filters: [Category] [Date] [Location] |
+-----------------------------+
| Event List:                 |
| +-------------------------+ |
| | Event Card 1            | |
| | Title, Date, Location   | |
| | [View Details]          | |
| +-------------------------+ |
| +-------------------------+ |
| | Event Card 2            | |
| +-------------------------+ |
+-----------------------------+
| [Create Event] (if Organizer)|
+-----------------------------+
```

## Event Detail Page
```
+-----------------------------+
|     Event Details           |
+-----------------------------+
| Event Title                 |
| Date: XXX                   |
| Location: XXX               |
| Description: ...            |
| Capacity: X/Y               |
+-----------------------------+
| Map: [Leaflet Map]          |
+-----------------------------+
| [Purchase Ticket]           |
| [Edit Event] (if Organizer) |
+-----------------------------+
```

## Create Event Page
```
+-----------------------------+
|    Create New Event         |
+-----------------------------+
| Title: [input]              |
| Description: [textarea]     |
| Date: [date picker]         |
| Location: [input]           |
| Capacity: [number]          |
| Category: [dropdown]        |
+-----------------------------+
| [Create Button]             |
+-----------------------------+
```

## Edit Event Page
```
+-----------------------------+
|      Edit Event             |
+-----------------------------+
| Title: [input]              |
| Description: [textarea]     |
| Date: [date picker]         |
| Location: [input]           |
| Capacity: [number]          |
| Category: [dropdown]        |
+-----------------------------+
| [Update Button]             |
| [Delete Button]             |
+-----------------------------+
```

## Attendee Dashboard
```
+-----------------------------+
|   Attendee Dashboard        |
+-----------------------------+
| Welcome, [User]!            |
+-----------------------------+
| My Tickets:                 |
| - Event 1 - Ticket #123     |
| - Event 2 - Ticket #456     |
+-----------------------------+
| Upcoming Events:            |
| - Event 3                   |
+-----------------------------+
| [Browse Events]             |
+-----------------------------+
```

## Organizer Dashboard
```
+-----------------------------+
|  Organizer Dashboard       |
+-----------------------------+
| Welcome, [User]!            |
+-----------------------------+
| My Events:                  |
| - Event 1 (Published)       |
| - Event 2 (Draft)           |
+-----------------------------+
| [Create New Event]          |
+-----------------------------+
```

## Admin Dashboard
```
+-----------------------------+
|    Admin Dashboard          |
+-----------------------------+
| Welcome, Admin!             |
+-----------------------------+
| Pending Events:             |
| - Event 1 [Approve] [Reject]|
| - Event 2 [Approve] [Reject]|
+-----------------------------+
| All Events:                 |
| - Event 1 (Approved)        |
| - Event 2 (Rejected)        |
+-----------------------------+
```

## Profile Page
```
+-----------------------------+
|       Profile               |
+-----------------------------+
| Name: [input]               |
| Email: [input]              |
| Role: [display]             |
+-----------------------------+
| [Update Profile]            |
+-----------------------------+
```

## Ticket Purchase Page
```
+-----------------------------+
|   Purchase Ticket           |
+-----------------------------+
| Event: Event Title          |
| Date: XXX                   |
| Price: $XX                  |
+-----------------------------+
| Quantity: [number]          |
| Total: $XXX                 |
+-----------------------------+
| [Purchase Button]           |
+-----------------------------+
```

## Calendar Page
```
+-----------------------------+
|       Calendar              |
+-----------------------------+
| [Month View] [Week View]    |
+-----------------------------+
| Calendar Grid:              |
| Mon Tue Wed Thu Fri Sat Sun |
|  1   2   3   4   5   6   7  |
| ...                         |
| Events marked on dates      |
+-----------------------------+
| Event Details on Click      |
+-----------------------------+
```

These wireframes provide a basic layout for each screen. Actual implementation uses React components with Tailwind CSS for styling and responsive design.