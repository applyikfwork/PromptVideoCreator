# Prompt-to-Video Creator

## Overview

This is a browser-based video creation tool that allows users to generate videos from JSON configuration files and uploaded media assets. The application features a dark-themed creative interface with a left sidebar for controls and asset management, and a main canvas area for video preview and rendering. Users can upload images, videos, and audio files, configure video properties through JSON editing, and render final videos with animations, transitions, and captions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- React Router (wouter) for lightweight client-side routing
- Single-page application architecture with component-based UI

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom dark theme
- Custom design system inspired by VS Code, Runway ML, and Figma
- Responsive layout with fixed 320px sidebar and flexible canvas area

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management
- Local component state for UI interactions
- React hooks for shared logic and side effects

**Video Rendering Engine**
- Canvas-based video rendering system with custom renderer classes:
  - `VideoRenderer`: Main orchestrator for video generation
  - `AssetLoader`: Handles loading and caching of media assets
  - `FrameScheduler`: Frame-accurate timing at configurable FPS
  - `AnimationEngine`: Implements zoom, pan, and Ken Burns effects using GSAP
  - `TransitionEngine`: Handles fade, crossfade, and slide transitions between clips
  - `CaptionRenderer`: Text overlay system with positioning and styling
- MediaRecorder API for WebM video export
- Real-time canvas preview with playback controls

**Form Handling & Validation**
- React Hook Form with Zod resolvers for type-safe form validation
- Zod schemas for runtime type checking and validation
- JSON schema validation for video project configuration

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server
- ESM module system for modern JavaScript
- Middleware-based request processing pipeline

**Development & Production Setup**
- Vite middleware integration for development with HMR
- Separate build process for client (Vite) and server (esbuild)
- Static file serving for production builds
- Environment-based configuration (NODE_ENV)

**Storage Interface**
- Abstract storage interface (`IStorage`) for future database integration
- In-memory storage implementation (`MemStorage`) as default
- Ready for database backend integration via storage adapter pattern

### Data Storage Solutions

**Database Layer (Configured but Not Implemented)**
- Drizzle ORM configured for PostgreSQL with Neon serverless driver
- Schema definitions in `shared/schema.ts` using Zod for validation
- Migration system configured via `drizzle-kit`
- Currently using in-memory storage; database ready to be provisioned

**Data Models**
- `AssetMetadata`: Media file information (id, name, type, url, dimensions)
- `VideoClip`: Individual clip configuration with animations and transitions
- `VideoProject`: Complete project specification including clips, styling, and output settings
- `TextStyle`: Global text styling for captions
- `OutputSettings`: Resolution, format, and quality configuration

**File Handling**
- Client-side file uploads via drag-and-drop (react-dropzone)
- Browser-native File API for media asset processing
- Base64/object URLs for client-side media preview
- No server-side file storage currently implemented

### Authentication and Authorization

No authentication or authorization system is currently implemented. The application runs as a client-side tool without user accounts or session management.

### External Dependencies

**Third-Party UI Libraries**
- Radix UI: Accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- Lucide React: Icon library for consistent iconography
- CMDK: Command palette component
- Embla Carousel: Touch-friendly carousel component
- react-dropzone: Drag-and-drop file upload functionality

**Animation & Graphics**
- GSAP (GreenSock Animation Platform): High-performance animations and easing
- HTML5 Canvas API: Video frame rendering and composition

**Utilities**
- clsx & tailwind-merge: Dynamic className composition
- class-variance-authority: Type-safe variant management for components
- date-fns: Date formatting and manipulation
- nanoid: Unique ID generation

**Development Tools**
- Replit-specific plugins: Cartographer, dev banner, runtime error overlay
- TypeScript for type safety across client and server
- PostCSS with Autoprefixer for CSS processing

**Database & ORM (Configured)**
- @neondatabase/serverless: PostgreSQL serverless driver
- Drizzle ORM: Type-safe database queries
- drizzle-zod: Zod schema integration with Drizzle
- connect-pg-simple: PostgreSQL session store (for future session management)

**Build & Runtime**
- Vite: Frontend build tool and dev server
- esbuild: Server-side bundling for production
- tsx: TypeScript execution for development server