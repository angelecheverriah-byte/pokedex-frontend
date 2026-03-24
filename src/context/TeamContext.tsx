import React, { createContext, useContext, useState, useEffect } from "react";
import { type PokemonBase } from "../types/pokemon";

interface TeamContextType {
  team: PokemonBase[];
  addToTeam: (pokemon: PokemonBase) => void;
  removeFromTeam: (id: number) => void;
  isPokemonInTeam: (id: number) => boolean;
}

const TeamContext = createContext<TeamContextType | undefined>(undefined);

export const TeamProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [team, setTeam] = useState<PokemonBase[]>([]);

  const addToTeam = (pokemon: PokemonBase) => {
    if (team.length >= 6) return alert("¡Equipo lleno!");
    if (!isPokemonInTeam(pokemon.id)) {
      setTeam([...team, pokemon]);
    }
  };

  const removeFromTeam = (id: number) => {
    setTeam(team.filter((p) => p.id !== id));
  };

  const isPokemonInTeam = (id: number) => team.some((p) => p.id === id);

  return (
    <TeamContext.Provider
      value={{ team, addToTeam, removeFromTeam, isPokemonInTeam }}
    >
      {children}
    </TeamContext.Provider>
  );
};

export const useTeam = () => {
  const context = useContext(TeamContext);
  if (!context) throw new Error("useTeam debe usarse dentro de TeamProvider");
  return context;
};
