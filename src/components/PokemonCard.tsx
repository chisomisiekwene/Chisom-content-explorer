"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Pokemon } from "@/types/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

const FALLBACK_IMAGE = "/globe.svg";

function formatLabel(value: string): string {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  const [imageSrc, setImageSrc] = useState<string>(pokemon.image || FALLBACK_IMAGE);

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className="group block h-full rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
    >
      <article className="flex h-full flex-col gap-4">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.3),_transparent_50%),linear-gradient(180deg,_#eff6ff_0%,_#ffffff_100%)]">
          <Image
            src={imageSrc}
            alt={formatLabel(pokemon.name)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-6 transition duration-300 group-hover:scale-105"
            onError={() => setImageSrc(FALLBACK_IMAGE)}
          />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">
              Pokemon
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {formatLabel(pokemon.name)}
            </h2>
          </div>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            #{pokemon.id}
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Types
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {pokemon.types.length > 0 ? (
              pokemon.types.map((type) => (
                <span
                  key={type}
                  className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-800"
                >
                  {formatLabel(type)}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">Unknown</span>
            )}
          </div>
        </div>

        <div className="mt-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Abilities
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {pokemon.abilities.length > 0
              ? pokemon.abilities.map(formatLabel).join(", ")
              : "Unknown"}
          </p>
        </div>
      </article>
    </Link>
  );
}
