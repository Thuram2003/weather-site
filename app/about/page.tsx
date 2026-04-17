import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">About WeatherApp</h1>
        <p className="text-secondary">Learn more about our weather application</p>
      </header>

      <div className="max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-secondary">
              WeatherApp provides accurate, real-time weather information to help you plan
              your day. We aggregate data from reliable sources to give you the most
              up-to-date forecasts.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-secondary">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Real-time weather updates</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>5-day weather forecast</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Hourly predictions</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Favorite locations</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Customizable settings</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Technology</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-secondary mb-4">
              Built with modern web technologies:
            </p>
            <div className="flex flex-wrap gap-2">
              {["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "React Query"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 glass rounded-full text-sm font-medium text-primary"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
