export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  abilities: string[];
}

export interface PokemonDetail extends Pokemon {
  height: number;
  weight: number;
}
