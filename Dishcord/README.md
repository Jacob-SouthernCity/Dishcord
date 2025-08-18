# Dishcord

A minimal mobile app scaffold built with React Native, Expo, and Supabase.

## Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g @expo/cli`

## Setup

1. **Clone and install dependencies:**

   ```bash
   git clone <repository-url>
   cd Dishcord
   npm install
   ```

2. **Environment configuration:**

   ```bash
   cp .env.example .env
   ```

   Fill in your Supabase credentials in `.env`:
   - `EXPO_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key

3. **Supabase setup:**
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key to `.env`
   - Run the SQL script in the Supabase SQL editor:
     ```sql
     -- Copy and paste contents of scripts/supabase-init.sql
     ```

## Development

### Start the development server

```bash
npm start
```

### Platform-specific builds

```bash
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

### Code quality

```bash
npm run lint           # Check for linting errors
npm run lint:fix       # Fix linting errors automatically
npm run format         # Format code with Prettier
npm run format:check   # Check code formatting
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
```

## Project Structure

```
app/
  (tabs)/
    index.tsx          # Dashboard placeholder
    account.tsx        # Profile placeholder
  auth/
    sign-in.tsx        # Sign-in screen (buttons only)
    callback.tsx       # Auth callback handler
  _layout.tsx          # Root layout with providers
components/
  Placeholder.tsx      # Reusable placeholder component
lib/
  supabase.ts          # Supabase client configuration
  query.ts             # TanStack Query setup
  store.ts             # Zustand store
  theme.ts             # React Native Paper theme
  config.ts            # Environment configuration
types/
  db.ts                # Database type definitions
scripts/
  supabase-init.sql    # Database schema setup
jest/
  sample.test.ts       # Sample tests
```

## Technology Stack

- **Frontend**: React Native + Expo with TypeScript
- **Navigation**: Expo Router v3 (file-based routing)
- **UI**: React Native Paper (Material Design)
- **State**: Zustand (lightweight global state)
- **Data Fetching**: TanStack Query v5
- **Backend**: Supabase (Auth + Database + Realtime)
- **Testing**: Jest + React Native Testing Library
- **Code Quality**: ESLint + Prettier

## What's Included

### ✅ Ready to use

- Tab navigation (Dashboard, Account)
- Auth screens (placeholder buttons)
- Provider setup (Paper, Query, SafeArea)
- Environment configuration with validation
- Database schema with RLS policies
- Testing and linting setup

### 📝 Ready to extend

- Business logic and API calls
- Real authentication handlers
- Database tables for your app
- TanStack Query hooks
- UI components and screens

## Database Setup

### Generate TypeScript types (optional)

After setting up your Supabase project:

```bash
npx supabase gen types typescript --project-id <PROJECT_ID> > types/db.ts
```

### Schema Notes

- `profiles` table for user data with RLS enabled
- Automatic profile creation on user signup
- Read-all, update-self policies configured

## Development Notes

- All screens are placeholder implementations
- No business logic implemented - pure scaffold
- Environment variables are validated at startup
- Build tested with `npx expo start`

## Next Steps

Add your business features:

1. **Authentication**: Implement magic link/OAuth handlers
2. **Database**: Add business tables and relationships
3. **API**: Create TanStack Query hooks for data fetching
4. **UI**: Build your app's screens and components
5. **Features**: Chat, maps, notifications, etc.

---

🤖 Generated with [Claude Code](https://claude.ai/code)
