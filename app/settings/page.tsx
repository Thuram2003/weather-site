"use client";

import { SettingsForm } from "@/components/settings/SettingsForm";

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Settings
        </h1>
        <p className="text-secondary">
          Customize your weather app experience
        </p>
      </header>

      <SettingsForm />
    </div>
  );
}
