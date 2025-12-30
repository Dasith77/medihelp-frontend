# MediCare - Telemedicine Booking Platform

A modern telemedicine platform enabling patients to book online doctor consultations and administrators to manage healthcare sessions efficiently.

## Overview

MediCare consists of two React applications:

- **Patient Web** - Patient-facing interface for searching doctors, booking consultations, and tracking appointments
- **Admin Web** - Dashboard for administrators to manage doctors, sessions, and live patient queues

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | Frontend framework |
| Vite | 5.0.8 | Build tool & dev server |
| Tailwind CSS | 3.3.6 | Styling |
| React Router | 6.20.0 | Client-side routing |
| Axios | 1.6.0 | HTTP client |
| Lucide React | 0.294.0 | Icons |

## Features

### Patient Portal
- Browse and search available doctors
- View doctor profiles and session schedules
- Book consultation time slots
- Complete checkout process
- Receive booking confirmations
- Track appointment status in real-time

### Admin Dashboard
- Secure JWT-based authentication
- Dashboard with system overview
- Doctor management (CRUD operations)
- Session scheduling and management
- Start/end consultation sessions
- Live queue monitoring and management

## Project Structure

```
medihelp-frontend/
├── patient-web/                 # Patient application
│   ├── src/
│   │   ├── components/
│   │   │   ├── booking/        # Booking slot components
│   │   │   ├── home/           # Landing page sections
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   └── sessions/       # Session cards
│   │   ├── pages/              # Route pages
│   │   ├── hooks/              # Custom React hooks
│   │   ├── services/           # API integration
│   │   └── App.jsx             # Main app with routing
│   └── package.json
│
├── admin-web/                   # Admin application
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/         # Shared components
│   │   │   └── layout/         # Header, Sidebar, Layout
│   │   ├── pages/              # Admin pages
│   │   ├── context/            # Auth context
│   │   ├── services/           # API with auth
│   │   └── App.jsx             # Main app with protected routes
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend API running on `http://localhost:8000`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medihelp-frontend
   ```

2. **Install Patient Web dependencies**
   ```bash
   cd patient-web
   npm install
   ```

3. **Install Admin Web dependencies**
   ```bash
   cd ../admin-web
   npm install
   ```

### Running the Applications

**Patient Web** (runs on port 3000):
```bash
cd patient-web
npm run dev
```

**Admin Web** (runs on port 3001):
```bash
cd admin-web
npm run dev
```

### Building for Production

```bash
# Patient Web
cd patient-web
npm run build

# Admin Web
cd admin-web
npm run build
```

## Configuration

### API Proxy

Both applications proxy API requests to the backend:

- API Base URL: `http://localhost:8000`
- API Path: `/api/v1`

Proxy configuration is set in `vite.config.js` for each application.

### Tailwind Theme

Custom color palette using teal/green shades:

```javascript
primary: {
  DEFAULT: '#1F4040',
  light: '#2A5555',
  lighter: '#E8F5F5'
}
```

## API Endpoints

### Public (Patient)
- `GET /api/v1/doctors` - List doctors
- `GET /api/v1/sessions` - List available sessions
- `POST /api/v1/bookings` - Create booking
- `GET /api/v1/bookings/:id` - Track booking

### Protected (Admin)
- `POST /api/v1/admin/auth/login` - Admin login
- `GET/POST/PUT/DELETE /api/v1/doctors` - Doctor management
- `GET/POST/PUT/DELETE /api/v1/sessions` - Session management
- `POST /api/v1/sessions/:id/start` - Start session
- `POST /api/v1/sessions/:id/end` - End session

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## License

This project is proprietary software. All rights reserved.

---

Built with React + Vite + Tailwind CSS
