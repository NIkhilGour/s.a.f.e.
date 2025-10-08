# S.A.F.E. - Safety Awareness For Excellence

## Overview

S.A.F.E. (Safety Awareness For Excellence) is a professional safety consulting website built with React and Express. The application serves as a corporate presence for Ankit Rathore's safety consulting services, providing information about safety solutions and training programs for industrial excellence across India. The site features a modern, professional design with dark/light theme support and is built using a full-stack TypeScript architecture.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component Library**: Shadcn/ui (New York style variant) built on Radix UI primitives
- Component system uses Tailwind CSS for styling with CSS variables for theming
- Custom design system following Material Design principles adapted for corporate/industrial context
- Comprehensive UI components including buttons, cards, dialogs, forms, and navigation elements

**Styling Approach**:
- Tailwind CSS with custom configuration for consistent spacing and design tokens
- Dual theme support (light/dark mode) with persistent user preference via localStorage
- Color palette designed for professional credibility with primary blue (trust/reliability) and safety orange (alerts/emphasis)
- Typography using Inter for body text and Space Grotesk for headings via Google Fonts

**State Management**:
- TanStack React Query for server state management and API requests
- React Context API for theme management
- Custom hooks for responsive behavior and toast notifications

**Routing**: Wouter for lightweight client-side routing

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**Development Setup**:
- Hot module replacement and development tooling via Vite
- Custom middleware for request logging and error handling
- Separation of concerns with modular route registration

**API Design**:
- RESTful API structure with `/api` prefix for all endpoints
- JSON-based request/response format
- Centralized error handling middleware

### Data Storage

**Database Strategy**:
- Drizzle ORM configured for PostgreSQL (via Neon serverless driver)
- Schema definition using Drizzle with Zod validation integration
- Currently implements basic user schema (id, username, password)
- In-memory storage fallback (MemStorage) for development/testing without database

**Session Management**:
- Session store configured with connect-pg-simple for PostgreSQL-backed sessions
- Supports persistent user sessions across server restarts

### Authentication & Authorization

**Current Implementation**:
- Basic user schema with username/password fields
- Infrastructure in place for session-based authentication
- Query client configured with unauthorized behavior handling (401 responses)

**Security Considerations**:
- Password storage implementation needed (hashing not yet implemented)
- Session management infrastructure ready for authentication flow

### Design System

**Visual Identity**:
- Professional corporate aesthetic emphasizing trust and credibility
- Safety-focused visual language using strategic color choices
- Clear information hierarchy for optimal readability
- Consistent spacing using Tailwind units (4, 8, 12, 16, 20, 24)

**Responsive Design**:
- Mobile-first approach with breakpoint-based adaptations
- Custom hook (useIsMobile) for responsive behavior at 768px breakpoint
- Adaptive typography scale across device sizes

**Component Architecture**:
- Atomic design methodology with reusable UI primitives
- Consistent variant patterns using class-variance-authority
- Accessible components following ARIA best practices via Radix UI

## External Dependencies

### Third-Party Services

**Neon Database**: Serverless PostgreSQL hosting
- Configured via DATABASE_URL environment variable
- Serverless driver for edge-compatible database access

### UI Component Libraries

**Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu
- Form controls, Navigation Menu, Popover, Select, Tabs, Toast
- All components follow WAI-ARIA accessibility standards

**Shadcn/ui**: Pre-built component implementations on top of Radix UI
- New York style variant for clean, professional appearance
- Full TypeScript support with proper type definitions

### Development Tools

**Google Fonts**: Typography hosting
- Inter font family for body text (weights 300-900)
- Space Grotesk for headings (weights 400-700)

### Build & Development

**Vite**: Build tool and development server
- React plugin for JSX transformation
- Path aliases for clean imports (@/, @shared/, @assets/)
- Production build outputs to dist/public

**Replit Plugins** (Development Only):
- Runtime error overlay for better error visibility
- Cartographer for code navigation
- Development banner for environment awareness

### Validation & Forms

**Zod**: Schema validation library
- Integration with Drizzle ORM for database schema validation
- React Hook Form resolver support via @hookform/resolvers

### Utility Libraries

- **clsx & tailwind-merge**: Conditional CSS class management
- **class-variance-authority**: Component variant management
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **embla-carousel-react**: Carousel/slider functionality