# ComicCraft - Digital Storytelling Platform

## Overview

ComicCraft is a full-stack web application designed for creating, sharing, and collaborating on digital stories and comics. The platform enables users to craft narratives through text-based stories and visual manga-style comics, with collaborative features for team-based content creation. Built with a modern tech stack, it provides a mobile-first experience optimized for creative workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Mobile-First Design**: Responsive layout with bottom navigation and touch-optimized interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with comprehensive route handling
- **File Processing**: Multer for handling image uploads with type validation
- **Session Management**: Express sessions with PostgreSQL store
- **Error Handling**: Centralized error middleware with proper HTTP status codes

### Database Architecture
- **Primary Database**: PostgreSQL using Neon serverless platform
- **ORM**: Drizzle ORM with TypeScript-first schema definitions
- **Schema Design**: Normalized relational design with the following core entities:
  - Users (profiles, authentication data)
  - Stories (text-based content with chapters)
  - Comics (visual content with pages)
  - Teams (collaborative groups)
  - Characters (reusable character definitions)
  - Social features (follows, likes, comments)

### Authentication System
- **Provider**: Replit OpenID Connect integration
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Authorization**: Middleware-based route protection with user context

### File Management
- **Upload Handling**: Local file storage with configurable size limits (10MB)
- **File Validation**: Type checking for image formats (JPEG, PNG, GIF, WebP)
- **Processing**: Image optimization for web delivery

### Development Workflow
- **Build System**: Vite for frontend with esbuild for backend bundling
- **Development Server**: Hot module replacement with Vite middleware integration
- **Database Migrations**: Drizzle Kit for schema management and migrations
- **Type Safety**: Shared TypeScript schemas between frontend and backend

### Performance Optimizations
- **Query Optimization**: Memoized database queries with proper indexing
- **Asset Optimization**: Lazy loading and code splitting via Vite
- **Caching Strategy**: Browser caching for static assets and session-based user data
- **Bundle Optimization**: Tree shaking and dead code elimination

### UI/UX Architecture
- **Design System**: Consistent color palette with dark/light theme support
- **Component Strategy**: Reusable UI components with variant-based styling
- **Interaction Patterns**: Touch-friendly controls with haptic feedback considerations
- **Progressive Enhancement**: Graceful degradation for slower connections

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL serverless platform for data persistence
- **Authentication**: Replit OpenID Connect for user identity management
- **Hosting**: Replit for development and deployment environment

### Frontend Libraries
- **UI Components**: Radix UI for accessible component primitives
- **Form Handling**: React Hook Form with Zod validation schemas
- **Icons**: Lucide React for consistent iconography
- **Styling**: Tailwind CSS with PostCSS processing

### Backend Services
- **Database Driver**: @neondatabase/serverless for optimized PostgreSQL connections
- **Session Store**: connect-pg-simple for PostgreSQL session management
- **File Processing**: Multer for multipart form data handling
- **WebSocket Support**: ws library for real-time features

### Development Tools
- **Build Tools**: Vite, esbuild, and TypeScript compiler
- **Database Tools**: Drizzle Kit for migrations and schema management
- **Development Plugins**: Replit-specific Vite plugins for enhanced development experience