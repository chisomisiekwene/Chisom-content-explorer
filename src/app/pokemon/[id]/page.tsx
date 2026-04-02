import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { fetchPokemonById } from "@/lib/api";
import { buildPokemonMetadata } from "@/components/DetailPage";
import type { PokemonDetail } from "@/types/pokemon";
import { buildPokemonMetadataServer } from "@/lib/metadata";

const DetailPage = dynamic(() => import("@/components/DetailPage"));
const DetailPageSkeleton = dynamic(() =>
  import("@/components/DetailPage").then((module) => module.DetailPageSkeleton),
);

interface PokemonDetailRouteProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>; // params is a Promise now
}) {
  const { id } = await params; // ✅ unwrap the promise

  try {
    const pokemon = await fetchPokemonById(id);
    return buildPokemonMetadataServer(pokemon);
  } catch {
    return buildPokemonMetadataServer(undefined);
  }
}

async function PokemonDetailContent({ id }: { id: string }) {
  let pokemon: PokemonDetail | undefined;
  let errorMessage: string | undefined;

  try {
    pokemon = await fetchPokemonById(id);
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Something went wrong while loading this Pokemon.";
  }

  return <DetailPage pokemon={pokemon} errorMessage={errorMessage} />;
}

export default async function PokemonDetailRoute({
  params,
}: PokemonDetailRouteProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(125,211,252,0.22),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#e0f2fe_45%,_#fff7ed_100%)] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Suspense fallback={<DetailPageSkeleton />}>
          <PokemonDetailContent id={id} />
        </Suspense>
      </div>
    </main>
  );
}
