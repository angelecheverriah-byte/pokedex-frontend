import React from "react";
import { useNavigate } from "react-router-dom";
import { useTeam } from "../context/TeamContext";
import { useTeamDetails } from "../hooks/useTeamDetails";
import StatBar from "../components/StatBar";

const Team: React.FC = () => {
  const { removeFromTeam } = useTeam();
  const { detailedTeam, loading } = useTeamDetails();
  const navigate = useNavigate();

  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.volume = 0.5;
    audio.play();
  };

  if (loading)
    return <div className="text-center p-20 font-bold">Cargando equipo...</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-black text-gray-800 mb-8 border-l-8 border-yellow-400 pl-4">
        Mi Equipo Pokémon
      </h1>

      {detailedTeam.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl text-center shadow-inner border-2 border-dashed">
          <p className="text-gray-400 text-xl">
            Aún no has seleccionado ningún Pokémon.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 text-blue-500 font-bold hover:underline"
          >
            Ir a la Pokédex →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {detailedTeam.map((pokemon) => (
            <div
              key={pokemon.id}
              className="bg-white rounded-3xl p-6 shadow-xl flex flex-col md:flex-row gap-6 border border-gray-100 relative overflow-hidden"
            >
              {/* Lado Izquierdo: Imagen y Nombre */}
              <div className="md:w-1/3 text-center">
                <div className="bg-gray-50 rounded-2xl p-4 mb-3">
                  <img
                    src={pokemon.image}
                    alt={pokemon.name}
                    className="w-full h-auto cursor-pointer hover:scale-110 transition-transform"
                    onClick={() => navigate(`/team/${pokemon.id}`)}
                  />
                </div>
                <h2 className="text-xl font-black capitalize text-gray-800">
                  {pokemon.name}
                </h2>
                <button
                  onClick={() => playSound(pokemon.cries)}
                  className="mt-3 bg-yellow-400 hover:bg-yellow-500 p-2 rounded-full transition-colors"
                  title="Escuchar sonido"
                >
                  🔊 Ver Grito
                </button>
              </div>

              {/* Lado Derecho: Stats y Tipos */}
              <div className="md:w-2/3">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-2">
                    {pokemon.types.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-gray-800 text-white text-[10px] rounded-lg uppercase font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => removeFromTeam(pokemon.id)}
                    className="text-red-400 hover:text-red-600 font-bold text-sm"
                  >
                    Eliminar 🗑️
                  </button>
                </div>

                <div className="space-y-1">
                  {pokemon.stats.slice(0, 4).map((s, idx) => (
                    <StatBar
                      key={s.name}
                      label={s.name}
                      value={s.value}
                      color={idx % 2 === 0 ? "bg-blue-500" : "bg-green-500"}
                    />
                  ))}
                </div>

                <button
                  onClick={() => navigate(`/team/${pokemon.id}`)}
                  className="w-full mt-4 py-2 border-2 border-blue-500 text-blue-500 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                >
                  Ver Detalles Completos
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Team;
