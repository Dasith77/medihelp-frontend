# MediHelp Frontend

React TypeScript frontend for the MediHelp healthcare appointment booking system.

## Tech Stack

- **Framework**: React 18.3.1
- **Language**: TypeScript 5.8.3
- **Build Tool**: Vite 5.4.19
- **UI Library**: shadcn/ui (Radix UI components)
- **Styling**: Tailwind CSS 3.4.17
- **Routing**: React Router DOM 6.30.1
- **Form Management**: React Hook Form 7.61.1
- **Data Fetching**: TanStack React Query 5.83.0
- **Validation**: Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Project Structure

```
frontend/
├── src/
│   ├── admin/                    # Admin portal
│   │   ├── pages/               # Admin pages
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── BookingManagement.tsx
│   │   │   ├── DoctorManagement.tsx
│   │   │   ├── QueueManagement.tsx
│   │   │   ├── SessionManagement.tsx
│   │   │   └── Notifications.tsx
│   │   ├── components/
│   │   │   └── AdminLayout.tsx
│   │   └── AdminRoutes.tsx
│   ├── pages/                   # Patient portal pages
│   │   ├── Home.tsx
│   │   ├── SlotSelection.tsx
│   │   ├── Checkout.tsx
│   │   ├── Confirmation.tsx
│   │   ├── TrackBooking.tsx
│   │   ├── SearchResults.tsx
│   │   └── NotFound.tsx
│   ├── components/              # Reusable components
│   │   ├── layout/             # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── booking/            # Booking components
│   │   │   ├── DoctorSelect.tsx
│   │   │   ├── PatientForm.tsx
│   │   │   ├── SessionCard.tsx
│   │   │   └── SlotGrid.tsx
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── table.tsx
│   │   │   └── ... (50+ components)
│   │   └── NavLink.tsx
│   ├── lib/
│   │   └── utils.ts            # Utility functions
│   ├── data/
│   │   └── mockData.ts         # Mock data
│   ├── hooks/                  # Custom hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── types/
│   │   └── index.ts            # TypeScript types
│   ├── main.tsx                # React entry point
│   ├── App.tsx                 # Main App component
│   ├── App.css                 # App styles
│   └── index.css               # Global styles
├── public/                      # Static assets
│   ├── favicon.ico
│   ├── robots.txt
│   └── placeholder.svg
├── index.html                   # HTML entry point
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── tsconfig.app.json           # TypeScript app config
├── tsconfig.node.json          # TypeScript Node config
├── vite.config.ts              # Vite configuration
├── tailwind.config.ts          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── eslint.config.js            # ESLint configuration
└── components.json             # shadcn/ui configuration
```

## Setup

### Prerequisites

- Node.js 16 or higher
- npm, yarn, pnpm, or bun

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
# or
bun install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint
npm run lint
```

## Environment Variables

Create a `.env` file in the frontend directory (if needed):

```env
# API Base URL
VITE_API_URL=http://localhost:8000/api

# Other environment variables as needed
```

## Features

### Patient Portal
- **Home Page**: Search and browse doctors
- **Slot Selection**: Choose appointment slots
- **Booking**: Book appointments with patient details
- **Confirmation**: View booking confirmation
- **Track Booking**: Track booking status and queue position

### Admin Portal
- **Dashboard**: Analytics and statistics
- **Doctor Management**: CRUD operations for doctors
- **Session Management**: Manage doctor sessions and schedules
- **Booking Management**: View and manage all bookings
- **Queue Management**: Real-time queue management
- **Notifications**: Send notifications to patients

## UI Components

This project uses **shadcn/ui**, a collection of re-usable components built using Radix UI and Tailwind CSS.

### Adding New Components

```bash
# Add a new shadcn/ui component
npx shadcn@latest add [component-name]

# Example: Add the dialog component
npx shadcn@latest add dialog
```

### Available Components

The project includes 50+ shadcn/ui components:
- Forms: Input, Textarea, Select, Checkbox, Radio, Switch
- Layout: Card, Separator, Tabs, Accordion, Sheet, Sidebar
- Feedback: Alert, Toast, Dialog, Popover, Tooltip
- Navigation: Button, Dropdown Menu, Menubar, Breadcrumb
- Data Display: Table, Badge, Avatar, Progress, Skeleton
- And many more...

## Styling

### Tailwind CSS

The project uses Tailwind CSS for styling. Customize the theme in `tailwind.config.ts`:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        // Your custom colors
      },
    },
  },
}
```

### CSS Variables

Global CSS variables are defined in `src/index.css` for theming.

## Routing

React Router DOM is used for navigation:

- `/` - Home page
- `/slots/:sessionId` - Slot selection
- `/checkout` - Checkout
- `/confirmation` - Booking confirmation
- `/track` - Track booking
- `/admin/login` - Admin login
- `/admin/dashboard` - Admin dashboard
- `/admin/doctors` - Doctor management
- `/admin/sessions` - Session management
- `/admin/bookings` - Booking management
- `/admin/queue` - Queue management
- `/admin/notifications` - Notifications

## State Management

### TanStack React Query

Used for server state management and data fetching:

```typescript
import { useQuery } from '@tanstack/react-query'

const { data, isLoading, error } = useQuery({
  queryKey: ['doctors'],
  queryFn: fetchDoctors,
})
```

### React Hook Form

Used for form state management:

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const form = useForm({
  resolver: zodResolver(schema),
})
```

## Type Safety

The project is fully typed with TypeScript. Types are defined in `src/types/index.ts`.

## Code Style

### ESLint

Linting configuration is in `eslint.config.js`. Run linter:

```bash
npm run lint
```

### TypeScript

TypeScript configuration is split into:
- `tsconfig.json` - Base configuration
- `tsconfig.app.json` - Application code
- `tsconfig.node.json` - Node/build tools

## Development Tips

1. **Hot Module Replacement (HMR)**: Vite provides fast HMR for instant feedback
2. **TypeScript**: Use strict mode for better type safety
3. **Component Organization**: Keep components small and focused
4. **Custom Hooks**: Extract reusable logic into custom hooks
5. **Code Splitting**: Use React.lazy() for route-based code splitting

## Troubleshooting

### Port Already in Use

```bash
# Change port in vite.config.ts or use:
npm run dev -- --port 3000
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Type check first
npm run type-check

# Then build
npm run build
```

## Performance

- Code splitting is configured via Vite
- Images are optimized
- React Query handles caching and background updates
- Lazy loading for admin routes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved.
