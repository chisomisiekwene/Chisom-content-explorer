"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import type { PokemonDetail } from "@/types/pokemon";

interface DetailPageProps {
  pokemon?: PokemonDetail;
  errorMessage?: string;
}

const FALLBACK_IMAGE = "/globe.svg";

function formatLabel(value: string): string {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function buildPokemonMetadata(pokemon?: PokemonDetail): Metadata {
  if (!pokemon) {
    return {
      title: "Pokemon Not Found | Pokemon Explorer",
      description: "The requested Pokemon could not be loaded.",
    };
  }

  const displayName = formatLabel(pokemon.name);
  return {
    title: `${displayName} | Pokemon Explorer`,
    description: `Explore ${displayName}'s types, abilities, height, and weight in the Pokemon Explorer.`,
  };
}

export function DetailPageSkeleton() {
  return (
    <section className="animate-pulse rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm md:p-10">
      <div className="h-4 w-40 rounded-full bg-slate-200" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="aspect-square rounded-[2rem] bg-slate-200" />
        <div className="space-y-5">
          <div className="h-4 w-24 rounded-full bg-slate-200" />
          <div className="h-10 w-2/3 rounded-full bg-slate-200" />
          <div className="h-20 w-full rounded-[1.5rem] bg-slate-200" />
          <div className="h-20 w-full rounded-[1.5rem] bg-slate-200" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-24 rounded-[1.5rem] bg-slate-200" />
            <div className="h-24 rounded-[1.5rem] bg-slate-200" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DetailPage({ pokemon, errorMessage }: DetailPageProps) {
  const [imageSrc, setImageSrc] = useState<string>(pokemon?.image || FALLBACK_IMAGE);

  if (errorMessage || !pokemon) {
    return (
      <section className="rounded-[2rem] border border-red-200 bg-red-50/90 p-8 text-center shadow-sm">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-red-500">
          <Link href="/" className="transition hover:text-red-700">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Pokemon</span>
        </nav>
        <h1 className="text-3xl font-bold text-red-700">Pokemon unavailable</h1>
        <p className="mt-3 text-sm leading-6 text-red-600">
          {errorMessage ?? "We could not load this Pokemon right now."}
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm md:p-10">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="transition hover:text-slate-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">Pokemon #{pokemon.id}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_55%),linear-gradient(180deg,_#f8fafc_0%,_#e0f2fe_100%)]">
          <Image
            src={imageSrc}
            alt={formatLabel(pokemon.name)}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8"
            priority
            onError={() => setImageSrc(FALLBACK_IMAGE)}
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-600">
            Pokemon Detail
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
              {formatLabel(pokemon.name)}
            </h1>
            <span className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              #{pokemon.id}
            </span>
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Types
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {pokemon.types.map((type) => (
                <span
                  key={type}
                  className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800"
                >
                  {formatLabel(type)}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Abilities
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {pokemon.abilities.map(formatLabel).join(", ")}
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                Height
              </p>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {(pokemon.height / 10).toFixed(1)} m
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                Weight
              </p>
              <p className="mt-3 text-3xl font-bold text-slate-900">
                {(pokemon.weight / 10).toFixed(1)} kg
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
