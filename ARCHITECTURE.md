# Weather App Architecture

## Project Structure

```
weather-app/
├── app/                      # Next.js App Router
│   ├── api/                 # API routes
│   │   └── weather/         # Weather API endpoints
│   ├── favorites/           # Favorites page
│   ├── forecast/            # Detailed forecast page
│   ├── settings/            # Settings page
│   ├── about/               # About page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   ├── loading.tsx          # Loading state
│   ├── error.tsx            # Error boundary
│   └── not-found.tsx        # 404 page
├── components/              # React components
│   ├── favorites/           # Favorite locations components
│   ├── layout/              # Layout components (Header, Footer)
│   ├── providers/           # Context providers
│   ├── settings/            # Settings components
│   ├── ui/                  # Reusable UI components
│   └── weather/             # Weather-specific components
├── hooks/                   # Custom React hooks
│   ├── use-favorites.ts     # Favorites management
│   ├── use-settings.ts      # Settings management
│   └── use-weather.ts       # Weather data fetching
├── lib/                     # Utility functions
│   ├── api-client.ts        # API client configuration
│   ├── constants.ts         # App constants
│   ├── utils.ts             # Helper functions
│   └── weather-icons.ts     # Weather icon utilities
├── types/                   # TypeScript type definitions
│   ├── index.ts             # Main types
│   └── weather.ts           # Weather-specific types
└── public/                  # Static assets

## Key Features

### Pages
- **Home**: Main weather dashboard with search and current conditions
- **Forecast**: Detailed hourly forecast view
- **Favorites**: Manage and view favorite locations
- **Settings**: Customize units, language, and preferences
- **About**: Information about the application

### Components
- **Weather Components**: Display current weather, forecasts, and statistics
- **UI Components**: Reusable components (Button, Card, Badge, Input, etc.)
- **Layout Components**: Header with navigation, Footer

### Data Management
- **React Query**: Server state management and caching
- **Local Storage**: Persist favorites and settings
- **API Routes**: Next.js API routes for server-side data fetching

### Styling
- **Tailwind CSS 4**: Utility-first CSS framework
- **Custom Theme**: Consistent color scheme and design system
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **Framework**: Next.js 16.2.2 (App Router)
- **UI Library**: React 19.2.4
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Notifications**: Sonner

## API Integration

The app integrates with OpenWeatherMap API:
- Current weather data
- 5-day forecast
- Hourly predictions
- Weather maps

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```
