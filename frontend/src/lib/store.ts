"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Collection = { id: string; name: string; description: string; toolSlugs: string[] };

type MarketplaceState = {
  favorites: string[];
  compared: string[];
  recent: string[];
  collections: Collection[];
  toggleFavorite: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  addRecent: (slug: string) => void;
  createCollection: (name: string) => void;
  deleteCollection: (id: string) => void;
  renameCollection: (id: string, name: string) => void;
  toggleCollectionTool: (id: string, slug: string) => void;
};

export const useMarketplaceStore = create<MarketplaceState>()(
  persist(
    (set) => ({
      favorites: [],
      compared: [],
      recent: [],
      collections: [],
      toggleFavorite: (slug) => set((state) => ({
        favorites: state.favorites.includes(slug)
          ? state.favorites.filter((item) => item !== slug)
          : [...state.favorites, slug],
      })),
      toggleCompare: (slug) => set((state) => ({
        compared: state.compared.includes(slug)
          ? state.compared.filter((item) => item !== slug)
          : state.compared.length < 4 ? [...state.compared, slug] : state.compared,
      })),
      clearCompare: () => set({ compared: [] }),
      addRecent: (slug) => set((state) => ({
        recent: [slug, ...state.recent.filter((item) => item !== slug)].slice(0, 12),
      })),
      createCollection: (name) => set((state) => ({
        collections: [...state.collections, {
          id: `${Date.now()}`,
          name,
          description: "A curated set of AI tools.",
          toolSlugs: [],
        }],
      })),
      deleteCollection: (id) => set((state) => ({
        collections: state.collections.filter((item) => item.id !== id),
      })),
      renameCollection: (id, name) => set((state) => ({
        collections: state.collections.map((item) => item.id === id ? { ...item, name } : item),
      })),
      toggleCollectionTool: (id, slug) => set((state) => ({
        collections: state.collections.map((item) => item.id === id ? {
          ...item,
          toolSlugs: item.toolSlugs.includes(slug)
            ? item.toolSlugs.filter((entry) => entry !== slug)
            : [...item.toolSlugs, slug],
        } : item),
      })),
    }),
    { name: "ai-marketplace-state" },
  ),
);
