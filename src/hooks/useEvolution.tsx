import { useState } from "react";
import axios from "axios";
import type { EvolutionStep } from "../types/pokemon";

export const useEvolution = () => {
  const [evolutionChain, setEvolutionChain] = useState<EvolutionStep[]>([]);
  const [loadingEv, setLoadingEv] = useState(false);

  const getEvolutionData = async (url: string) => {
    setLoadingEv(true);
    try {
      const { data } = await axios.get(url);
      const steps: EvolutionStep[] = [];

      // Función interna recursiva para recorrer el árbol
      const traverseChain = async (chainNode: any) => {
        // 1. Obtener datos del Pokémon actual del nodo
        const pokemonName = chainNode.species.name;
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
        );

        steps.push({
          id: res.data.id,
          name: pokemonName,
          image: res.data.sprites.other["official-artwork"].front_default,
        });

        // 2. Si tiene evoluciones (evolves_to es un array)
        if (chainNode.evolves_to.length > 0) {
          // Recorremos cada evolución posible
          // (Usamos [0] para evoluciones lineales como Charmander,
          // o podrías mapear si quieres manejar casos como Eevee)
          await traverseChain(chainNode.evolves_to[0]);
        }
      };

      await traverseChain(data.chain);
      setEvolutionChain(steps);
    } catch (error) {
      console.error("Error en la cadena evolutiva:", error);
    } finally {
      setLoadingEv(false);
    }
  };

  return { evolutionChain, getEvolutionData, loadingEv };
};
