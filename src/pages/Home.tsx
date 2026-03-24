import React from "react";
import { usePokemon } from "../hooks/usePokemon";
import PokemonCard from "../components/PokemonCard";
import { useTeam } from "../context/TeamContext";

const Home: React.FC = () => {
  const { pokemon, loading, loadMore, hasMore } = usePokemon();
  const { team } = useTeam();

  return (
    <div className="container mx-auto p-6">
      {/* Header informativo del equipo */}
      <div className="mb-8 p-4 bg-red-600 rounded-2xl text-white flex justify-between items-center shadow-xl">
        <div>
          <h1 className="text-2xl font-black">Pokemon Agregados</h1>
          <p className="text-red-100 opacity-80">
            Selecciona hasta 6 Pokémon para tu equipo
          </p>
        </div>
        <div className="text-right">
          <span className="text-4xl font-black">{team.length}</span>
          <span className="text-xl opacity-60">/6</span>
        </div>
      </div>

      {/* Grid de Pokémon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {pokemon.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      {/* Botón de Paginación */}
      {hasMore && (
        <div className="flex justify-center mt-12 mb-8">
          <button
            onClick={loadMore}
            disabled={loading}
            className="px-8 py-3 bg-gray-800 text-white rounded-full font-bold hover:bg-gray-900 transition-all shadow-lg disabled:opacity-50"
          >
            {loading ? "Cargando..." : "Ver más Pokémon"}
          </button>
        </div>
      )}

      {!hasMore && !loading && (
        <p className="text-center text-gray-400 mt-8 italic">
          Has llegado al final de los primeros 151 Pokémon.
        </p>
      )}
    </div>
  );
};

export default Home;
