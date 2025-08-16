# Authentication System Setup Guide

## Overview

This project includes a complete authentication system built with Astro, React, TypeScript, and Tailwind CSS. It connects to a Rails API backend for user management.

## Features

- User registration and login
- JWT token-based authentication
- Protected routes
- Global state management with Zustand
- Form validation with React Hook Form and Zod
- Responsive design with Tailwind CSS
- Persistent authentication state
- **Complete dashboard integration** with real-time data from Rails API
- **Expense tracking visualization** with charts and metrics
- **Category breakdown** with color-coded charts
- **Recent transactions table** with emojis and formatting
- **Real-time data loading** with loading states and error handling

## Configuration

### 1. Environment Variables

Create a `.env` file in the root directory:

```bash
PUBLIC_API_URL=http://localhost:3000
```

Replace with your actual Rails API URL.

### 2. Rails API Endpoints

Ensure your Rails API has these endpoints:

- `POST /users/sign_in` - Login (returns JWT token)
- `DELETE /users/sign_out` - Logout
- `POST /users` - User registration
- `GET /api/v1/profile` - User profile (protected)
- `GET /api/v1/dashboard` - Dashboard with expense summary and recent transactions (protected)

### 3. API Request/Response Format

#### Login Request (`POST /users/sign_in`):

```json
{
  "user": {
    "email": "test@example.com",
    "password": "password123"
  }
}
```

#### Registration Request (`POST /users`):

```json
{
  "user": {
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }
}
```

#### API Response Format:

Your API should return responses in this format:

```json
{
  "status": "success",
  "message": "Signed in successfully",
  "data": {
    "user": { "id": 1, "email": "user@example.com" },
    "token": "eyJhbGciOiJIUzI1NiJ9..."
  }
}
```

#### Dashboard Response (`GET /api/v1/dashboard`):

```json
{
  "status": "success",
  "data": {
    "user": { "id": 1, "email": "user@example.com" },
    "summary": {
      "total_expenses": "5442.43",
      "total_count": 20,
      "this_month": "3261.63",
      "by_category": {
        "Health": "1217.2",
        "Bills": "1125.81",
        "Transport": "736.38",
        "Entertainment": "293.74",
        "Food": "901.64",
        "Shopping": "1167.66"
      }
    },
    "recent_expenses": [
      {
        "id": 29,
        "description": "Sample expense 9",
        "amount": "363.84",
        "category": "Shopping",
        "date": "2025-08-16",
        "formatted_amount": "363.84",
        "category_with_emoji": "🛍️ Shopping"
      }
    ]
  }
}
```

## Project Structure

```
src/
├── components/
│   ├── LoginForm.tsx          # Login form component
│   ├── RegisterForm.tsx       # Registration form component
│   ├── Navigation.tsx         # Navigation bar
│   └── ProtectedRoute.tsx     # Route protection component
├── pages/
│   ├── index.astro            # Home page
│   ├── login.astro            # Login page
│   ├── register.astro         # Registration page
│   ├── dashboard.astro        # Dashboard (protected)
│   └── profile.astro          # Profile (protected)
├── stores/
│   └── authStore.ts           # Authentication state store
├── services/
│   └── api.ts                 # API service
├── types/
│   └── auth.ts                # TypeScript types
├── config/
│   └── env.ts                 # Environment configuration
└── styles/
    └── global.css             # Global styles with Tailwind
```

## Usage

### Starting the Development Server

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

## Authentication Flow

1. **Registration**: User fills out registration form → API call → Store token → Redirect to dashboard
2. **Login**: User fills out login form → API call → Store token → Redirect to dashboard
3. **Protected Routes**: Check authentication state → Validate token → Render content or redirect
4. **Logout**: Clear stored data → API call → Redirect to home

**Note**: After successful login/registration, users are automatically redirected to the dashboard (`/dashboard`), which serves as the main authenticated area of the application.

## Security Features

- JWT token storage in localStorage (with Zustand persistence)
- Automatic token validation on protected routes
- Form validation with Zod schemas
- Secure API communication with proper headers
- Route protection with automatic redirects

## Customization

### Styling

- Modify `tailwind.config.js` for theme customization
- Update component classes for design changes
- Add custom CSS in `src/styles/global.css`

### API Integration

- Update `src/services/api.ts` for different API endpoints
- Modify request/response handling as needed
- Add new API methods for additional functionality

### State Management

- Extend `src/stores/authStore.ts` for additional state
- Add new stores for other application features
- Implement middleware for advanced state logic

## Troubleshooting

### Common Issues

1. **API Connection Errors**

   - Check `PUBLIC_API_URL` environment variable
   - Verify Rails API is running
   - Check CORS configuration on Rails side

2. **Authentication Not Persisting**

   - Check browser localStorage
   - Verify Zustand persistence configuration
   - Check for JavaScript errors in console

3. **Protected Routes Not Working**
   - Verify token is stored correctly
   - Check API endpoint for profile validation
   - Ensure proper redirect handling

### Debug Mode

Enable debug logging by adding to your environment:

```bash
DEBUG=true
```

## Dependencies

- **Astro**: Static site generator
- **React**: UI components
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Zustand**: State management
- **React Hook Form**: Form handling
- **Zod**: Schema validation

## Support

For issues or questions:

1. Check the console for JavaScript errors
2. Verify API endpoint responses
3. Check environment variable configuration
4. Ensure all dependencies are installed
