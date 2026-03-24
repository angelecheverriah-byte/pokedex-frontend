// src/hooks/usePokemon.ts
import { useState, useEffect } from "react";
import axios from "axios";
import type { PokemonBase } from "../types/pokemon";

export const usePokemon = () => {
  const [pokemon, setPokemon] = useState<PokemonBase[]>([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const limit = 25;

  const fetchPokemon = async () => {
    // Evitar que cargue más si ya llegamos al límite de Kanto (151)
    if (offset >= 151) return;

    setLoading(true);
    try {
      // Pedimos la lista de nombres y URLs
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
      );

      const promises = res.data.results.map(async (p: any) => {
        const detail = await axios.get(p.url);
        return {
          id: detail.data.id,
          name: detail.data.name,
          image: detail.data.sprites.other["official-artwork"].front_default,
          types: detail.data.types.map((t: any) => t.type.name),
        };
      });

      const newPokemon = await Promise.all(promises);

      // FILTRO DE SEGURIDAD: Evitar duplicados por ID antes de setear el estado
      setPokemon((prev) => {
        const combined = [...prev, ...newPokemon];
        // Solo nos quedamos con los primeros 151 y eliminamos duplicados por ID
        return combined
          .filter(
            (item, index, self) =>
              index === self.findIndex((t) => t.id === item.id),
          )
          .slice(0, 151);
      });
    } catch (error) {
      console.error("Error cargando pokémon", error);
    } finally {
      setLoading(false);
    }
  };

  // Se ejecuta la primera vez
  useEffect(() => {
    fetchPokemon();
  }, [offset]); // Ahora depende del offset

  const loadMore = () => {
    setOffset((prev) => prev + limit);
  };

  return { pokemon, loading, loadMore, hasMore: offset < 150 };
};
