import React from "react";
import type { PokemonBase } from "../types/pokemon";
import { useTeam } from "../context/TeamContext";

interface Props {
  pokemon: PokemonBase;
}

const PokemonCard: React.FC<Props> = ({ pokemon }) => {
  const { addToTeam, isPokemonInTeam, team } = useTeam();
  const selected = isPokemonInTeam(pokemon.id);

  return (
    <div
      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
        selected
          ? "border-blue-500 bg-blue-50 shadow-lg"
          : "border-gray-200 bg-white hover:border-blue-300"
      }`}
    >
      <div className="relative">
        <span className="absolute top-0 left-0 text-xs font-bold text-gray-400">
          #{pokemon.id.toString().padStart(3, "0")}
        </span>
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="w-32 h-32 mx-auto drop-shadow-md"
        />
      </div>

      <h3 className="text-center mt-2 capitalize font-bold text-gray-700">
        {pokemon.name}
      </h3>

      <div className="flex justify-center gap-2 mt-2">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="px-2 py-1 text-[10px] rounded-full bg-gray-100 text-gray-600 uppercase font-semibold"
          >
            {type}
          </span>
        ))}
      </div>

      <button
        onClick={() => addToTeam(pokemon)}
        disabled={selected || team.length >= 6}
        className={`w-full mt-4 py-2 rounded-lg text-sm font-bold transition-colors ${
          selected
            ? "bg-green-500 text-white cursor-default"
            : "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300"
        }`}
      >
        {selected ? "En el equipo" : "Seleccionar"}
      </button>
    </div>
  );
};

export default PokemonCard;
