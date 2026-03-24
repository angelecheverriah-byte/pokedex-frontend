import { useState, useEffect } from "react";
import axios from "axios";
import type { PokemonFull } from "../types/pokemon";
import { useTeam } from "../context/TeamContext";

export const useTeamDetails = () => {
  const { team } = useTeam();
  const [detailedTeam, setDetailedTeam] = useState<PokemonFull[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const promises = team.map(async (p) => {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${p.id}`,
        );
        const data = res.data;

        return {
          ...p,
          stats: data.stats.map((s: any) => ({
            name: s.stat.name,
            value: s.base_stat,
          })),
          cries: data.cries?.latest || data.cries?.legacy,
          height: data.height,
          weight: data.weight,
        } as PokemonFull;
      });

      const results = await Promise.all(promises);
      setDetailedTeam(results);
      setLoading(false);
    };

    if (team.length > 0) fetchDetails();
    else {
      setDetailedTeam([]);
      setLoading(false);
    }
  }, [team]);

  return { detailedTeam, loading };
};
