import { LoadingSpinner } from "@/components/ui/loading";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner />
        <p className="mt-4 text-gray-600">Loading weather data...</p>
      </div>
    </div>
  );
}
