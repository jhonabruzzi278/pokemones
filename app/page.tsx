import Pokedex from "./ui/pokedex";

type PokemonListResponse = {
  results: Array<{ name: string; url: string }>;
};

type PokemonDetailResponse = {
  id: number;
  name: string;
  sprites: { front_default: string | null };
  types: Array<{ type: { name: string } }>;
  height: number;
  weight: number;
};

export type PokemonCard = {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
};

const TOTAL_POKEMON = 30;

export default async function Home() {
  const listResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${TOTAL_POKEMON}`,
    { next: { revalidate: 3600 } },
  );

  if (!listResponse.ok) {
    throw new Error("No se pudo cargar la lista de Pokemones");
  }

  const listData = (await listResponse.json()) as PokemonListResponse;

  const pokemon = await Promise.all(
    listData.results.map(async (entry, index) => {
      const detailResponse = await fetch(entry.url, {
        next: { revalidate: 3600 },
      });

      if (!detailResponse.ok) {
        return {
          id: index + 1,
          name: entry.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`,
          types: [],
          height: 0,
          weight: 0,
        };
      }

      const detail = (await detailResponse.json()) as PokemonDetailResponse;

      return {
        id: detail.id,
        name: detail.name,
        image:
          detail.sprites.front_default ??
          `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${detail.id}.png`,
        types: detail.types.map((item) => item.type.name),
        height: detail.height,
        weight: detail.weight,
      };
    }),
  );

  return <Pokedex pokemon={pokemon} />;
}
