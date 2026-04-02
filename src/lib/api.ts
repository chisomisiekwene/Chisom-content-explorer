import type { Pokemon, PokemonDetail } from "@/types/pokemon";

interface PokemonListItem {
  name: string;
  url: string;
}

interface PokemonListResponse {
  results: PokemonListItem[];
}

interface PokemonDetailResponse {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
  height: number;
  weight: number;
}

const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2/pokemon";
const REVALIDATE_SECONDS = 3600;

function mapPokemonDetail(detailData: PokemonDetailResponse): PokemonDetail {
  return {
    id: detailData.id,
    name: detailData.name,
    image:
      detailData.sprites.other?.["official-artwork"]?.front_default ??
      detailData.sprites.front_default ??
      "",
    types: detailData.types.map(({ type }) => type.name),
    abilities: detailData.abilities.map(({ ability }) => ability.name),
    height: detailData.height,
    weight: detailData.weight,
  };
}

export async function fetchPokemon(
  limit: number = 20,
  offset: number = 0,
): Promise<Pokemon[]> {
  const listResponse = await fetch(
    `${POKEAPI_BASE_URL}?limit=${limit}&offset=${offset}`,
    {
      next: { revalidate: REVALIDATE_SECONDS },
    },
  );

  if (!listResponse.ok) {
    throw new Error("Failed to fetch Pokemon list");
  }

  const listData: PokemonListResponse = await listResponse.json();

  try {
    const pokemon = await Promise.all(
      listData.results.map(async ({ url }) => {
        const detailResponse = await fetch(url, {
          next: { revalidate: REVALIDATE_SECONDS },
        });

        if (!detailResponse.ok) {
          throw new Error(`Failed to fetch Pokemon details: ${url}`);
        }

        const detailData: PokemonDetailResponse = await detailResponse.json();

        const pokemon = mapPokemonDetail(detailData);

        return {
          id: pokemon.id,
          name: pokemon.name,
          image: pokemon.image,
          types: pokemon.types,
          abilities: pokemon.abilities,
        } satisfies Pokemon;
      }),
    );

    return pokemon;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }

    throw new Error("Failed to fetch Pokemon details");
  }
}

export async function fetchPokemonById(id: string | number): Promise<PokemonDetail> {
  const detailResponse = await fetch(`${POKEAPI_BASE_URL}/${id}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!detailResponse.ok) {
    throw new Error("Failed to fetch Pokemon details");
  }

  const detailData: PokemonDetailResponse = await detailResponse.json();
  return mapPokemonDetail(detailData);
}
