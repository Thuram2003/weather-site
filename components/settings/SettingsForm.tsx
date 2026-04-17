"use client";

import { useSettings } from "@/hooks/use-settings";
import { toast } from "sonner";

export function SettingsForm() {
  const { settings, updateSettings } = useSettings();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    updateSettings({
      unit: formData.get("unit") as "metric" | "imperial",
      language: formData.get("language") as string,
      notifications: formData.get("notifications") === "on",
    });
    
    toast.success("Settings saved successfully");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Temperature Unit
          </label>
          <select
            name="unit"
            defaultValue={settings.unit}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="metric">Celsius (°C)</option>
            <option value="imperial">Fahrenheit (°F)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Language
          </label>
          <select
            name="language"
            defaultValue={settings.language}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="notifications"
            id="notifications"
            defaultChecked={settings.notifications}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label
            htmlFor="notifications"
            className="ml-2 text-sm font-medium text-gray-900"
          >
            Enable weather notifications
          </label>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
