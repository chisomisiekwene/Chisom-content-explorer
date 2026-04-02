// src/lib/metadata.ts
import type { Metadata } from "next";
import type { PokemonDetail } from "@/types/pokemon";

export function buildPokemonMetadataServer(
  pokemon?: PokemonDetail
): Metadata {
  if (!pokemon) {
    return {
      title: "Pokemon Not Found",
      description: "This Pokémon could not be loaded.",
    };
  }

  return {
    title: pokemon.name,
    description: `Learn more about ${pokemon.name}, its types, abilities, height, and weight.`,
    openGraph: {
      title: pokemon.name,
      description: `Learn more about ${pokemon.name}, its types, abilities, height, and weight.`,
      images: [
        {
          url: pokemon.image || "/fallback.png",
          width: 400,
          height: 400,
        },
      ],
    },
  };
}