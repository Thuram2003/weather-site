"use client";

import { useState } from "react";
import { useFavorites } from "@/hooks/use-favorites";
import { toast } from "sonner";

export function AddFavorite() {
  const [input, setInput] = useState("");
  const { addFavorite } = useFavorites();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      addFavorite(input.trim());
      toast.success(`Added ${input.trim()} to favorites`);
      setInput("");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Add New Favorite
      </h3>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city name..."
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add
        </button>
      </form>
    </div>
  );
}
