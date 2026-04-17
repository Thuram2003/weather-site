# Developer Guide

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- OpenWeatherMap API key

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
NEXT_PUBLIC_WEATHER_API_URL=https://api.openweathermap.org/data/2.5
```

4. Run development server:
```bash
npm run dev
```

## Project Structure

### App Directory (`/app`)
Next.js 16 uses the App Router. Each folder represents a route:
- `app/page.tsx` → `/`
- `app/forecast/page.tsx` → `/forecast`
- `app/favorites/page.tsx` → `/favorites`

### Components (`/components`)
Organized by feature:
- `weather/` - Weather-specific components
- `ui/` - Reusable UI components
- `layout/` - Layout components
- `favorites/` - Favorites feature components
- `settings/` - Settings feature components

### Hooks (`/hooks`)
Custom React hooks for:
- Data fetching (`use-weather.ts`)
- Local state management (`use-favorites.ts`, `use-settings.ts`)

### Types (`/types`)
TypeScript type definitions for type safety

### Lib (`/lib`)
Utility functions and configurations:
- `api-client.ts` - Axios configuration
- `utils.ts` - Helper functions
- `constants.ts` - App constants

## Key Concepts

### Data Fetching
We use React Query for server state management:

```typescript
import { useCurrentWeather } from "@/hooks/use-weather";

const { data, isLoading, error } = useCurrentWeather(location);
```

### Local Storage
Favorites and settings are persisted in localStorage:

```typescript
import { useFavorites } from "@/hooks/use-favorites";

const { favorites, addFavorite, removeFavorite } = useFavorites();
```

### Styling
Tailwind CSS with custom utilities:

```tsx
<div className="bg-white rounded-xl shadow-lg p-6">
  <h2 className="text-2xl font-bold text-gray-900">Title</h2>
</div>
```

## Adding New Features

### 1. Create a new page
```tsx
// app/new-page/page.tsx
export default function NewPage() {
  return <div>New Page</div>;
}
```

### 2. Add a new component
```tsx
// components/feature/NewComponent.tsx
export function NewComponent() {
  return <div>Component</div>;
}
```

### 3. Create a custom hook
```typescript
// hooks/use-feature.ts
export function useFeature() {
  // Hook logic
  return { data };
}
```

## Best Practices

1. **Use TypeScript**: Always type your components and functions
2. **Component Organization**: Keep components small and focused
3. **Custom Hooks**: Extract reusable logic into hooks
4. **Error Handling**: Always handle loading and error states
5. **Accessibility**: Use semantic HTML and ARIA labels
6. **Performance**: Use React Query for caching and optimization

## Testing

```bash
# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

- `NEXT_PUBLIC_WEATHER_API_KEY` - OpenWeatherMap API key (required)
- `NEXT_PUBLIC_WEATHER_API_URL` - API base URL (optional)

## Troubleshooting

### API Key Issues
Ensure your API key is valid and added to `.env.local`

### Build Errors
Clear `.next` folder and rebuild:
```bash
rm -rf .next
npm run build
```

### Type Errors
Run type check:
```bash
npx tsc --noEmit
```
