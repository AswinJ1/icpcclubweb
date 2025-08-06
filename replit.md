# Overview

This is a full-stack web application for the Amrita ICPC Club, designed to serve as a centralized platform for competitive programming activities. The application features a modern React frontend with a Node.js/Express backend, showcasing member rankings, training resources, IOI preparation materials, announcements, contests, and a calendar system. The UI follows a neo-brutalism design aesthetic with bold colors and distinctive visual elements.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **Styling**: Tailwind CSS with custom neo-brutalism design system
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Animations**: Framer Motion for smooth transitions and interactions

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints under `/api` prefix
- **Request Handling**: JSON middleware with URL encoding support
- **Development**: Hot reload with Vite middleware integration
- **Error Handling**: Centralized error middleware with structured responses

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Type Safety**: Full TypeScript integration with Drizzle-Zod validation
- **Tables**: Users, Codeforces users, training videos, IOI videos, announcements, blog posts, contests, and calendar events

## Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User System**: Basic username/password authentication
- **Security**: Cookie-based sessions with secure configuration

## Design System
- **Theme**: Neo-brutalism with custom CSS variables
- **Colors**: Electric pink, neon green, gold, and brutal black/white
- **Typography**: Inter font family with JetBrains Mono for code
- **Components**: Heavily customized shadcn/ui components
- **Responsive**: Mobile-first design with Tailwind breakpoints

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Modern TypeScript ORM with schema-first approach

## UI Libraries
- **Radix UI**: Comprehensive set of accessible React components
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Production-ready motion library for React
- **Lucide React**: Clean and customizable icon library

## Development Tools
- **Vite**: Fast build tool with HMR and plugin ecosystem
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast bundling for production builds
- **Replit**: Development environment integration with custom plugins

## Content Management
- **YouTube Integration**: Embedded video players for training content
- **JSON Storage**: Structured data for tags, categories, and metadata
- **File Uploads**: Asset management through attached_assets directory

## API Integrations
- **Codeforces API**: Real-time competitive programming rankings and user data
- **Contest Platforms**: Integration capabilities for multiple CP platforms
- **Calendar Systems**: Event management and scheduling features