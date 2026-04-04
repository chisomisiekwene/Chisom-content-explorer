"use client";

import { useEffect, useMemo, useState, startTransition } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { Pokemon } from "@/types/pokemon";

interface ListingPageProps {
  pokemon: Pokemon[];
  errorMessage?: string;
}

function PokemonCardSkeleton() {
  return (
    <article className="animate-pulse rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm">
      <div className="aspect-square rounded-2xl bg-slate-200" />
      <div className="mt-4 h-3 w-20 rounded-full bg-slate-200" />
      <div className="mt-3 h-7 w-2/3 rounded-full bg-slate-200" />
      <div className="mt-5 h-3 w-16 rounded-full bg-slate-200" />
      <div className="mt-2 h-6 w-full rounded-full bg-slate-200" />
      <div className="mt-5 h-3 w-24 rounded-full bg-slate-200" />
      <div className="mt-2 h-4 w-full rounded-full bg-slate-200" />
      <div className="mt-2 h-4 w-4/5 rounded-full bg-slate-200" />
    </article>
  );
}

const PokemonCard = dynamic(() => import("@/components/PokemonCard"), {
  loading: () => <PokemonCardSkeleton />,
});

const SEARCH_PARAM = "search";
const TYPE_PARAM = "type";
const SEARCH_DEBOUNCE_MS = 400;
const PAGE_PARAM = "page";
const ITEM_PER_PAGE = 20;

function formatLabel(value: string): string {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function ListingPageSkeleton() {
  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <PokemonCardSkeleton key={index} />
      ))}
    </section>
  );
}

export default function ListingPage({
  pokemon,
  errorMessage,
}: ListingPageProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get(SEARCH_PARAM) ?? "";
  const currentType = searchParams.get(TYPE_PARAM) ?? "all";
  const currentPage = Number(searchParams.get(PAGE_PARAM) ?? "1");

  const [searchValue, setSearchValue] = useState<string>(currentSearch);

  useEffect(() => {
    setSearchValue(currentSearch);
  }, [currentSearch]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const normalizedSearch = searchValue.trim().toLowerCase();

      if (normalizedSearch) {
        params.set(SEARCH_PARAM, normalizedSearch);
      } else {
        params.delete(SEARCH_PARAM);
      }

      const nextQuery = params.toString();
      const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      const currentUrl = searchParams.toString()
        ? `${pathname}?${searchParams.toString()}`
        : pathname;

      if (nextUrl !== currentUrl) {
        startTransition(() => {
          router.replace(nextUrl, { scroll: false });
        });
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [pathname, router, searchParams, searchValue]);

  const availableTypes = useMemo(() => {
    return Array.from(new Set(pokemon.flatMap((entry) => entry.types))).sort();
  }, [pokemon]);

  const filteredPokemon = useMemo(() => {
    const normalizedSearch = currentSearch.trim().toLowerCase();
    const normalizedType = currentType.toLowerCase();

    return pokemon.filter((entry) => {
      const matchesSearch =
        !normalizedSearch ||
        entry.name.toLowerCase().includes(normalizedSearch) ||
        entry.abilities.some((ability) =>
          ability.toLowerCase().includes(normalizedSearch),
        );
      const matchesType =
        normalizedType === "all" ||
        entry.types.some((type) => type.toLowerCase() === normalizedType);

      return matchesSearch && matchesType;
    });
  }, [currentSearch, currentType, pokemon]);

const paginatedPokemon = useMemo(() => {
  const start = (currentPage - 1) * ITEM_PER_PAGE;
  const end = start + ITEM_PER_PAGE;
  return filteredPokemon.slice(start, end);
}, [filteredPokemon, currentPage]);

const totalPages = Math.ceil(filteredPokemon.length / ITEM_PER_PAGE);

function handlePageChange(nextPage: number) {
  const params = new URLSearchParams(searchParams.toString());

  if (nextPage <= 1) {
    params.delete(PAGE_PARAM);
  } else {
    params.set(PAGE_PARAM, String(nextPage));
  }

  const nextUrl = params.toString()
    ? `${pathname}?${params.toString()}`
    : pathname;

  startTransition(() => {
    router.replace(nextUrl, { scroll: false });
  });
}

  function handleTypeChange(nextType: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (nextType === "all") {
      params.delete(TYPE_PARAM);
    } else {
      params.set(TYPE_PARAM, nextType);
    }

    const nextQuery = params.toString();
    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;

    startTransition(() => {
      router.replace(nextUrl, { scroll: false });
    });
  }

  function handleReset() {
    setSearchValue("");
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  }

  if (errorMessage) {
    return (
      <section className="rounded-3xl border border-red-200 bg-red-50/90 p-8 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-red-700">Unable to load Pokemon</h2>
        <p className="mt-3 text-sm leading-6 text-red-600">{errorMessage}</p>
      </section>
    );
  }

  if (pokemon.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-12 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">No Pokemon found</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          There are no Pokemon to display right now. Please try again in a moment.
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-5 shadow-sm sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px_auto] lg:items-end">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
              Search
            </span>
            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search by name or ability"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
              Type
            </span>
            <select
              value={currentType}
              onChange={(event) => handleTypeChange(event.target.value)}
              className="mt-2 cursor-pointer w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-200"
            >
              <option value="all">All types</option>
              {availableTypes.map((type) => (
                <option key={type} value={type}>
                  {formatLabel(type)}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-2xl cursor-pointer border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
          >
            Reset filters
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
            {filteredPokemon.length} result{filteredPokemon.length === 1 ? "" : "s"}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
            {currentPage} of {totalPages} page{totalPages === 1 ? "" : "s"}
          </span>
          {currentSearch ? (
            <span className="rounded-full bg-amber-100 px-3 py-1 font-medium text-amber-800">
              Search: {currentSearch}
            </span>
          ) : null}
          {currentType !== "all" ? (
            <span className="rounded-full bg-sky-100 px-3 py-1 font-medium text-sky-800">
              Type: {formatLabel(currentType)}
            </span>
          ) : null}
        </div>
      </section>

      {filteredPokemon.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-12 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">No matching Pokemon</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Try a different search term or clear the current type filter.
          </p>
        </section>
      ) : (
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {paginatedPokemon.map((entry) => (
            <PokemonCard key={entry.id} pokemon={entry} />
          ))}
        </section>
      )}

      <div className="flex items-center justify-center gap-4 mt-6">
  <button
    onClick={() => handlePageChange(currentPage - 1)}
    disabled={currentPage === 1}
    className="px-4 py-2 cursor-pointer rounded-xl border disabled:opacity-50"
  >
    Previous
  </button>

  <span className="text-sm font-medium">
    Page {currentPage} of {totalPages}
  </span>

  <button
    onClick={() => handlePageChange(currentPage + 1)}
    disabled={currentPage === totalPages}
    className="px-4 py-2 cursor-pointer rounded-xl border disabled:opacity-50"
  >
    Next
  </button>
</div>
    </div>
  );
}
