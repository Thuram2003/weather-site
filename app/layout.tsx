import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";
import { WeatherProvider } from "@/contexts/WeatherContext";
import { WeatherLayout } from "@/components/layout/WeatherLayout";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Weather App - Real-time Weather Forecast",
  description: "Get accurate weather forecasts and current conditions for any location",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-screen flex flex-col font-sans" suppressHydrationWarning>
        <QueryProvider>
          <WeatherProvider>
            <Header />
            <main className="flex-1 relative overflow-hidden">
              <WeatherLayout>
                {children}
              </WeatherLayout>
            </main>
            <Footer />
            <Toaster position="top-right" richColors />
          </WeatherProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
