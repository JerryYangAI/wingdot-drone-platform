# WingDot Drone Light Show Platform

## Overview

WingDot is a full-stack web application for booking drone light show services worldwide. The platform offers both corporate event solutions and personal celebration packages, with a comprehensive content management system showcasing case studies, achievements, and testimonials. Built as a modern React application with a Node.js/Express backend, the system is designed for global scalability with support for 100+ cities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **Routing**: Wouter for lightweight client-side navigation
- **UI Framework**: Shadcn/UI components built on Radix UI primitives with Tailwind CSS
- **State Management**: TanStack Query (React Query) for server state and API management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Styling**: Tailwind CSS with custom design tokens for brand colors (electric blue, neon purple, gold)

The frontend follows a component-based architecture with clear separation between UI components, pages, and business logic. Custom hooks manage complex interactions like counter animations and mobile responsiveness.

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with consistent error handling and request logging
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations
- **Development**: Vite integration for hot module replacement in development mode

The backend uses a clean architecture pattern with separated concerns for routing, storage, and business logic. The storage layer provides flexibility to switch between different database implementations.

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect configuration
- **Database**: PostgreSQL with connection via Neon Database serverless
- **Schema**: Type-safe database schemas with Zod validation integration
- **Migrations**: Managed through Drizzle Kit with versioned migration files

Core entities include case studies, achievements, booking inquiries, testimonials, and cities, all with proper relationships and constraints.

### Development Environment
- **Hot Reload**: Custom Vite integration for seamless development experience
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Build Process**: Separate frontend (Vite) and backend (ESBuild) compilation
- **Error Handling**: Runtime error overlay for development debugging

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: PostgreSQL serverless database connection
- **drizzle-orm**: Type-safe database ORM with migration support
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Accessible UI primitive components
- **react-hook-form**: Form state management and validation
- **zod**: Runtime type validation and schema definition

### UI and Styling
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Consistent icon library
- **embla-carousel-react**: Touch-friendly carousel components

### Development Tools
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution for server development
- **@replit/vite-plugin-***: Replit-specific development enhancements

The system is designed with scalability in mind, using modern web technologies that support both development velocity and production performance. The architecture enables easy extension for new features like payment processing, advanced booking management, or multi-language support.