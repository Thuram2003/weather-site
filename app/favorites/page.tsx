"use client";

import { FavoritesList } from "@/components/favorites/FavoritesList";
import { AddFavorite } from "@/components/favorites/AddFavorite";

export default function FavoritesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Favorite Locations
        </h1>
        <p className="text-secondary">
          Quick access to your saved locations
        </p>
      </header>

      <div className="space-y-6">
        <AddFavorite />
        <FavoritesList />
      </div>
    </div>
  );
}
