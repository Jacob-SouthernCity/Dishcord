# Dishcord

A minimal mobile app scaffold built with React Native, Expo, and Supabase.

## Prerequisites

- **Node.js 18+**: [Download here](https://nodejs.org/)
- **Git**: [Download here](https://git-scm.com/)
- **Expo CLI**: `npm install -g @expo/cli`
- **Mobile device** or **simulator** for testing

## Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/Jacob-SouthernCity/Dishcord.git
cd Dishcord/Dishcord

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### 2. Configure Environment

Edit `.env` file with your Supabase credentials:

```env
# Supabase Configuration
EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Start Development

```bash
npm start
```

## 📱 Testing on Your Phone

### Option 1: Expo Go (Recommended for Development)

1. **Install Expo Go:**
   - **iOS**: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)
   - **Android**: [Download from Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Connect to Development Server:**
   - Run `npm start` in your terminal
   - **iOS**: Open Expo Go → Scan QR code from terminal
   - **Android**: Open Expo Go → Scan QR code from terminal
   - **Alternative**: Enter URL manually (shown in terminal)

3. **Troubleshooting Connection:**
   - Ensure phone and computer are on same WiFi network
   - If QR doesn't work, use the URL method in Expo Go
   - Check firewall settings if connection fails

### Option 2: Simulators/Emulators

```bash
# iOS Simulator (macOS only, requires Xcode)
npm run ios

# Android Emulator (requires Android Studio)
npm run android

# Web Browser (for testing UI only)
npm run web
```

### Option 3: Build Standalone App

For production builds or app store distribution:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account (create one at expo.dev)
eas login

# Configure project for builds
eas build:configure

# Build for Android (generates APK)
eas build --platform android --profile preview

# Build for iOS (requires Apple Developer account)
eas build --platform ios --profile preview

# Build for app stores
eas build --platform all --profile production
```

## 🔧 Development Workflow

### Running the App

```bash
# Start development server
npm start

# Platform-specific development
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

### Code Quality

```bash
# Linting
npm run lint           # Check for errors
npm run lint:fix       # Auto-fix errors

# Formatting
npm run format         # Format all code
npm run format:check   # Check formatting

# Testing
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
```

## 🗄️ Database Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Wait for database to be ready (~2 minutes)

### 2. Setup Database Schema

1. Go to **SQL Editor** in Supabase dashboard
2. Copy and paste contents of `scripts/supabase-init.sql`
3. Click **Run** to execute

### 3. Get API Keys

1. Go to **Settings** → **API**
2. Copy **Project URL** and **anon public** key
3. Add to your `.env` file

### 4. Generate TypeScript Types (Optional)

```bash
# After setting up Supabase project
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/db.ts
```

## 📁 Project Structure

```
Dishcord/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Dashboard screen
│   │   └── account.tsx    # Account screen
│   ├── auth/              # Authentication screens
│   │   ├── sign-in.tsx    # Sign-in screen
│   │   └── callback.tsx   # Auth callback handler
│   └── _layout.tsx        # Root layout with providers
├── components/            # Reusable UI components
│   └── Placeholder.tsx    # Sample component
├── lib/                   # Core utilities
│   ├── supabase.ts       # Supabase client
│   ├── query.ts          # TanStack Query setup
│   ├── store.ts          # Zustand global state
│   ├── theme.ts          # UI theme configuration
│   └── config.ts         # Environment config
├── types/                 # TypeScript definitions
│   └── db.ts             # Database types
├── scripts/               # Setup scripts
│   └── supabase-init.sql # Database schema
├── jest/                  # Tests
│   └── sample.test.ts    # Sample tests
└── assets/               # Images, fonts, etc.
```

## 🛠️ Technology Stack

- **Frontend**: React Native + Expo with TypeScript
- **Navigation**: Expo Router v3 (file-based routing)
- **UI Framework**: React Native Paper (Material Design)
- **State Management**: Zustand (lightweight global state)
- **Data Fetching**: TanStack Query v5
- **Backend**: Supabase (Auth + Database + Realtime)
- **Testing**: Jest + React Native Testing Library
- **Code Quality**: ESLint + Prettier

## ✅ What's Ready

### Working Features

- ✅ Tab navigation (Dashboard, Account)
- ✅ Authentication screens (placeholder buttons)
- ✅ Provider setup (Paper UI, Query, SafeArea)
- ✅ Environment configuration with validation
- ✅ Database schema with Row Level Security
- ✅ Testing and linting configuration
- ✅ TypeScript configuration
- ✅ Build and deployment setup

### Ready to Implement

- 🔄 Real authentication (magic link, OAuth)
- 🔄 Business logic and API calls
- 🔄 Chat functionality
- 🔄 Map integration
- 🔄 Push notifications
- 🔄 Additional screens and features

## 🚀 Deployment

### Development Builds

```bash
# Preview build (for testing)
eas build --platform android --profile preview
eas build --platform ios --profile preview
```

### Production Builds

```bash
# Production builds (for app stores)
eas build --platform android --profile production
eas build --platform ios --profile production

# Submit to app stores
eas submit --platform android
eas submit --platform ios
```

## 🐛 Troubleshooting

### Common Issues

**"Metro bundler can't resolve module"**

```bash
npm start -- --clear
```

**"Environment variables not found"**

- Check `.env` file exists and has correct values
- Restart development server after changing `.env`

**"Expo Go connection issues"**

- Ensure same WiFi network
- Try manual URL entry in Expo Go
- Check computer firewall settings

**"Build fails with dependencies"**

```bash
rm -rf node_modules package-lock.json
npm install
```

### Getting Help

- Check [Expo Documentation](https://docs.expo.dev/)
- Visit [Supabase Documentation](https://supabase.com/docs)
- Ask team members in project chat
- Create GitHub issues for bugs

## 🤝 Contributing

### Before Making Changes

1. Pull latest changes: `git pull origin main`
2. Create feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test thoroughly: `npm test && npm run lint`
5. Commit and push: `git commit -m "feat: your feature" && git push`
6. Create Pull Request

### Code Standards

- Follow TypeScript best practices
- Use Prettier for formatting (`npm run format`)
- Write tests for new features
- Update README for significant changes
- Follow conventional commit messages

## 📝 Next Steps

### Immediate Tasks

1. **Setup Supabase**: Create project and run schema
2. **Test on device**: Install Expo Go and test app
3. **Plan features**: Discuss what to build first

### Feature Development

1. **Authentication**: Implement real sign-in/sign-up
2. **User Profiles**: Extend profile management
3. **Chat System**: Real-time messaging
4. **Maps Integration**: Location-based features
5. **Push Notifications**: User engagement

---

🤖 Generated with [Claude Code](https://claude.ai/code) | Last updated: $(date)
