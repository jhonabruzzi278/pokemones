"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { PokemonCard } from "../page";

type PokedexProps = {
  pokemon: PokemonCard[];
};

export default function Pokedex({ pokemon }: PokedexProps) {
  const [query, setQuery] = useState("");

  const filteredPokemon = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) {
      return pokemon;
    }

    return pokemon.filter((item) => item.name.includes(value));
  }, [pokemon, query]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-orange-200 p-6 sm:p-10">
      <main className="mx-auto w-full max-w-5xl rounded-3xl border border-black/10 bg-white/90 p-6 shadow-2xl backdrop-blur-sm sm:p-10">
        <header className="mb-8 flex flex-col gap-4">
          <h1 className="text-4xl font-black tracking-tight text-red-600 sm:text-5xl">
            Mini Pokedex
          </h1>
          <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
            Busca un Pokemon por nombre y explora una lista sencilla con sus
            sprites.
          </p>
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value.toLowerCase())}
            placeholder="Ej: pikachu"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-red-500 transition focus:ring-2 sm:max-w-md"
          />
        </header>

        <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filteredPokemon.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={96}
                height={96}
                className="mx-auto"
                unoptimized
              />
              <p className="mt-2 text-xs font-semibold text-slate-500">
                #{item.id.toString().padStart(3, "0")}
              </p>
              <h2 className="text-sm font-bold capitalize text-slate-800 sm:text-base">
                {item.name}
              </h2>
              <p className="mt-1 text-xs capitalize text-slate-600">
                {item.types.length > 0 ? item.types.join(", ") : "sin tipo"}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Altura: {item.height} | Peso: {item.weight}
              </p>
            </article>
          ))}
        </section>

        {filteredPokemon.length === 0 ? (
          <p className="mt-6 text-sm font-medium text-slate-600">
            No hay resultados para &quot;{query}&quot;.
          </p>
        ) : null}
      </main>
    </div>
  );
}
