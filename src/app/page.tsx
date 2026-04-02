import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { fetchPokemon } from "@/lib/api";
import type { Pokemon } from "@/types/pokemon";

const ListingPage = dynamic(() => import("@/components/ListingPage"));
const ListingPageSkeleton = dynamic(() =>
  import("@/components/ListingPage").then((module) => module.ListingPageSkeleton),
);

export const metadata: Metadata = {
  title: "Pokemon Explorer",
  description: "Browse a fast, responsive gallery of Pokemon powered by Next.js and PokeAPI.",
};

interface HomePageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

async function PokemonListingContent() {
  let pokemon: Pokemon[] = [];
  let errorMessage: string | undefined;

  try {
    pokemon = await fetchPokemon(151, 0);
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Something went wrong while loading Pokemon.";
  }

  return <ListingPage pokemon={pokemon} errorMessage={errorMessage} />;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  await searchParams;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.22),_transparent_30%),linear-gradient(180deg,_#fff7ed_0%,_#eff6ff_45%,_#f8fafc_100%)] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-amber-600">
            Pokemon Explorer
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Search and filter Pokemon in a shareable URL
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Browse the first 151 Pokemon with debounced search, type filtering,
            image optimization, cached API fetches, and responsive Tailwind UI.
          </p>
        </header>

        <Suspense fallback={<ListingPageSkeleton />}>
          <PokemonListingContent />
        </Suspense>
      </div>
    </main>
  );
}
