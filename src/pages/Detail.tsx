import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import type { PokemonFull } from "../types/pokemon";
import { useEvolution } from "../hooks/useEvolution";
import StatBar from "../components/StatBar";

const Detail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<PokemonFull | null>(null);
  const { evolutionChain, getEvolutionData, loadingEv } = useEvolution();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFullDetail = async () => {
      try {
        setLoading(true);
        // 1. Datos del Pokémon (Stats, tipos, cries)
        const resDetail = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${id}`,
        );
        // 2. Datos de la Especie (Descripción y URL de Evolución)
        const resSpecies = await axios.get(
          `https://pokeapi.co/api/v2/pokemon-species/${id}`,
        );

        const description =
          resSpecies.data.flavor_text_entries.find(
            (entry: any) => entry.language.name === "es",
          )?.flavor_text || resSpecies.data.flavor_text_entries[0].flavor_text;

        setPokemon({
          id: resDetail.data.id,
          name: resDetail.data.name,
          image: resDetail.data.sprites.other["official-artwork"].front_default,
          types: resDetail.data.types.map((t: any) => t.type.name),
          stats: resDetail.data.stats.map((s: any) => ({
            name: s.stat.name,
            value: s.base_stat,
          })),
          cries: resDetail.data.cries?.latest || resDetail.data.cries?.legacy,
          height: resDetail.data.height,
          weight: resDetail.data.weight,
          description: description.replace(/\f/g, " "), // Limpiar caracteres raros
          evolutionChain: [],
        });

        // 3. Llamamos al hook de evolución con la URL obtenida de species
        getEvolutionData(resSpecies.data.evolution_chain.url);
      } catch (err) {
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchFullDetail();
  }, [id]);

  if (loading || !pokemon)
    return <div className="p-20 text-center">Cargando detalles...</div>;

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 font-bold hover:underline"
      >
        ← Volver
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden">
        {/* Header con imagen y datos básicos */}
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 text-white flex flex-col md:flex-row items-center gap-8">
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="w-64 h-64 drop-shadow-2xl"
          />
          <div className="flex-1">
            <h1 className="text-5xl font-black capitalize mb-2">
              {pokemon.name}
            </h1>
            <div className="flex gap-3 mb-4">
              {pokemon.types.map((t) => (
                <span
                  key={t}
                  className="px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-blue-50 italic text-lg leading-relaxed">
              "{pokemon.description}"
            </p>
          </div>
        </div>

        {/* Cuerpo del detalle */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Info Física y Sonido */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Información Física
            </h3>
            <div className="flex gap-8 mb-6">
              <div className="text-center bg-gray-50 p-4 rounded-2xl flex-1">
                <p className="text-xs text-gray-400 font-bold uppercase">
                  Altura
                </p>
                <p className="text-xl font-black">{pokemon.height / 10} m</p>
              </div>
              <div className="text-center bg-gray-50 p-4 rounded-2xl flex-1">
                <p className="text-xs text-gray-400 font-bold uppercase">
                  Peso
                </p>
                <p className="text-xl font-black">{pokemon.weight / 10} kg</p>
              </div>
            </div>
            <button
              onClick={() => new Audio(pokemon.cries).play()}
              className="w-full py-4 bg-yellow-400 rounded-2xl font-black text-gray-800 hover:bg-yellow-500 transition-all flex justify-center items-center gap-2"
            >
              🔊 ESCUCHAR GRITO
            </button>
          </div>

          {/* Estadísticas */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Estadísticas Base
            </h3>
            {pokemon.stats.map((s, idx) => (
              <StatBar
                key={s.name}
                label={s.name}
                value={s.value}
                color={idx % 2 === 0 ? "bg-indigo-500" : "bg-pink-500"}
              />
            ))}
          </div>
        </div>

        {/* Cadena Evolutiva */}
        <div className="p-8 border-t border-gray-100 bg-gray-50">
          <h3 className="text-xl font-bold mb-8 text-gray-800 text-center">
            Cadena Evolutiva
          </h3>
          {loadingEv ? (
            <p className="text-center italic">Cargando evoluciones...</p>
          ) : (
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
              {evolutionChain.map((step, idx) => (
                <React.Fragment key={step.id}>
                  <div
                    className="text-center cursor-pointer group"
                    onClick={() => navigate(`/team/${step.id}`)}
                  >
                    <div className="w-24 h-24 bg-white rounded-full p-2 shadow-md group-hover:shadow-xl group-hover:scale-110 transition-all mb-2">
                      <img
                        src={step.image}
                        alt={step.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="font-bold capitalize text-sm">{step.name}</p>
                  </div>
                  {idx < evolutionChain.length - 1 && (
                    <span className="text-3xl text-gray-300 font-light hidden md:block">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Detail;
