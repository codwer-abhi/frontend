# Frontend Route Structure

This document outlines the route grouping structure used in the Shiksharth LMS frontend application.

## Route Groups

### 1. `(home)` - Landing Page
- **Layout**: `app/(home)/layout.tsx`
- **Page**: `app/(home)/page.tsx`
- **Purpose**: Main landing page with Header and Footer
- **Route**: `/`

### 2. `auth` - Authentication
- **Layout**: `app/auth/layout.tsx`
- **Page**: `app/auth/page.tsx`
- **Purpose**: Login/Register pages with authentication-specific styling
- **Route**: `/auth`

### 3. `dashboard` - Dashboard Pages
- **Layout**: `app/dashboard/layout.tsx`
- **Pages**: 
  - `app/dashboard/student/page.tsx`
  - `app/dashboard/company/page.tsx`
  - `app/dashboard/freelancer/page.tsx`
  - `app/dashboard/college/page.tsx`
- **Purpose**: Role-specific dashboard pages with Sidebar navigation
- **Routes**: `/dashboard/student`, `/dashboard/company`, `/dashboard/freelancer`, `/dashboard/college`

### 4. `about` - About Pages
- **Layout**: `app/about/layout.tsx`
- **Page**: `app/about/page.tsx`
- **Purpose**: About pages with Header and Footer
- **Route**: `/about`

### 5. `api` - API Routes
- **Structure**: `app/api/auth/`
- **Purpose**: Backend API endpoints
- **Routes**: `/api/auth/*`

## Layout Hierarchy

1. **Root Layout** (`app/layout.tsx`)
   - Provides global providers and metadata
   - No Header/Footer (handled by route groups)

2. **Route Group Layouts**
   - Each route group has its own `layout.tsx`
   - Handles specific styling and components for that route type
   - Provides consistent layout within the route group

3. **Page Components**
   - Individual `page.tsx` files within each route group
   - Focus on content specific to that route

## Benefits of This Structure

1. **Separation of Concerns**: Each route group handles its own layout
2. **Code Organization**: Related pages are grouped together
3. **Reusability**: Layouts can be shared within route groups
4. **Maintainability**: Easier to manage and update specific sections
5. **Performance**: Better code splitting and lazy loading

## File Structure

```
app/
├── (home)/
│   ├── layout.tsx
│   └── page.tsx
├── auth/
│   ├── layout.tsx
│   └── page.tsx
├── dashboard/
│   ├── layout.tsx
│   ├── student/
│   │   └── page.tsx
│   ├── company/
│   │   └── page.tsx
│   ├── freelancer/
│   │   └── page.tsx
│   └── college/
│       └── page.tsx
├── about/
│   ├── layout.tsx
│   └── page.tsx
├── api/
│   └── auth/
│       ├── [...nextauth]/
│       ├── register/
│       └── reset-users/
├── layout.tsx
├── globals.css
└── favicon.ico
``` 