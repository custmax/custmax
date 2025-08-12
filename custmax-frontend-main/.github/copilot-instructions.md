# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a Next.js application inspired by bolt.new - an AI-powered code generation platform. The project uses:

- **Framework**: Next.js 14 with App Router and TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + styled-components
- **UI Components**: Shadcn UI with Radix UI primitives
- **Payment Integration**: Stripe Elements
- **Icons**: Lucide React

## Coding Guidelines

### Architecture
- Use functional components with hooks
- Implement Redux Toolkit for global state management
- Follow Next.js App Router conventions
- Use TypeScript for type safety

### Styling
- Primary styling with Tailwind CSS utilities
- Use styled-components for complex styling needs
- Follow mobile-first responsive design
- Maintain consistent spacing and color schemes

### Components
- Create reusable UI components in `src/components/ui/`
- Use Shadcn UI patterns and Radix UI primitives
- Implement proper accessibility attributes
- Add proper TypeScript interfaces for props

### State Management
- Use Redux Toolkit slices for different feature domains
- Implement async thunks for API calls
- Keep state normalized and minimal
- Use selectors for derived state

### Code Quality
- Use semantic HTML elements
- Implement proper error handling
- Add loading states for async operations
- Follow Next.js performance best practices
- Use proper TypeScript types (avoid `any`)

## Features to Implement
- AI chat interface for code generation
- Real-time code editor with syntax highlighting
- Project template gallery
- User authentication system
- Subscription and payment handling
- Project sharing and collaboration
- File management system
