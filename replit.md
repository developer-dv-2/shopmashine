# Overview

This is a full-stack industrial equipment catalog application built with React (frontend), Express (backend), and Drizzle ORM for database management. The application features a modern industrial equipment marketplace where users can browse products by categories, search through equipment, and submit inquiries. It includes a comprehensive admin panel for managing products, categories, and customer inquiries.

The system supports bilingual functionality (Russian and Uzbek) and provides a responsive design with modern UI components. The application serves as a B2B platform for industrial equipment sales and lead generation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing, providing a lightweight alternative to React Router
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **Internationalization**: React-i18next for bilingual support (Russian/Uzbek)
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Layer**: Drizzle ORM with PostgreSQL using Neon Database serverless connection
- **Storage Strategy**: Implements an interface-based storage pattern with in-memory seeding for development
- **API Design**: RESTful API endpoints following CRUD patterns for categories, products, inquiries, and users
- **Middleware**: Custom logging middleware for API request tracking and error handling

## Data Storage Solutions
- **Primary Database**: PostgreSQL using Neon Database's serverless offering
- **ORM**: Drizzle ORM with schema-first approach and type-safe queries
- **Migration Strategy**: Drizzle Kit for database schema management and migrations
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Schema Validation**: Zod schemas for runtime type checking and API validation

## Database Schema Design
The system uses four main entities:
- **Categories**: Hierarchical product categories with multilingual support and product counts
- **Products**: Industrial equipment with pricing, specifications, images, and category relationships
- **Inquiries**: Customer inquiry system with status tracking and product references
- **Users**: Admin user management with role-based permissions

## API Structure
- **Categories API**: Full CRUD operations with hierarchical category support
- **Products API**: Advanced filtering by category, brand, price range, and search functionality
- **Inquiries API**: Customer inquiry submission and admin management with status tracking
- **File Organization**: Modular route handling with dedicated storage interface abstraction

## Development Tools & Build Process
- **Build System**: Vite for frontend bundling with ESBuild for server compilation
- **Development Server**: Express with Vite middleware integration for hot module replacement
- **Type Safety**: Comprehensive TypeScript configuration with strict mode enabled
- **Code Quality**: ESLint and Prettier configurations for consistent code formatting
- **Path Aliases**: Configured path mapping for clean imports across client, server, and shared modules

# External Dependencies

## Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: CLI tool for database migrations and schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives for building the component system
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Icon library providing consistent iconography

## Forms & Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Resolver library for form validation integration
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation

## State Management & Data Fetching
- **@tanstack/react-query**: Data synchronization and caching library for server state
- **react-i18next**: Internationalization framework for multi-language support

## Development & Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **@replit/vite-plugin-runtime-error-modal**: Development error handling for Replit environment
- **typescript**: Type system for JavaScript providing compile-time type checking
- **esbuild**: Fast JavaScript bundler used for server-side compilation