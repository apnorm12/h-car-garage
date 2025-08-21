# H-Car Garage Inc - Auto Repair Website

## Overview

This is a full-stack web application for H-Car Garage Inc, an automotive repair shop in San Diego, CA. The application serves as a business website showcasing services, customer reviews, and contact information. It's built as a modern single-page application with a React frontend and Express backend, designed to provide an engaging user experience for potential customers seeking auto repair services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom automotive-themed color scheme and responsive design
- **State Management**: TanStack Query for server state management and data fetching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for API server
- **Language**: TypeScript for type safety across the full stack
- **Architecture Pattern**: RESTful API design with modular route organization
- **Development Server**: Custom Vite integration for seamless development experience
- **Storage Interface**: Abstracted storage layer with in-memory implementation (ready for database integration)

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema**: User management system with username/password authentication model
- **Migrations**: Automated database migrations using Drizzle Kit
- **Current Implementation**: In-memory storage for development with prepared interfaces for database integration

### Component Architecture
- **Design System**: Modular component structure following atomic design principles
- **Navigation**: Scroll-spy navigation with smooth scrolling between sections
- **Layout**: Section-based layout (Hero, About, Reviews, Services, Contact) optimized for business presentation
- **Responsive Design**: Mobile-first approach with breakpoint-based responsive behavior

### Development Tools
- **Type Safety**: Comprehensive TypeScript configuration across client, server, and shared modules
- **Code Quality**: ESLint and Prettier integration for consistent code formatting
- **Development Experience**: Hot module replacement and real-time error overlay for rapid development
- **Path Mapping**: Organized import aliases for clean code organization

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive primitive components for accessible user interfaces
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for modern typography
- **Font Awesome**: Additional icons for automotive-specific elements

### Backend Services
- **Neon Database**: PostgreSQL-compatible serverless database (configured but not yet implemented)
- **Session Management**: PostgreSQL session store for user authentication
- **Development Tools**: tsx for TypeScript execution and esbuild for production builds

### Third-party Integrations
- **Google Maps**: Embedded maps and location services for business address
- **Yelp Integration**: Direct links to business reviews and ratings
- **Font CDNs**: External font loading for performance optimization

### Development and Build
- **Vite Plugins**: Runtime error overlay and development cartographer for enhanced debugging
- **Drizzle Kit**: Database schema management and migration tools
- **TanStack Query**: Advanced data fetching and caching capabilities
- **React Hook Form**: Form validation and submission handling (configured for future use)