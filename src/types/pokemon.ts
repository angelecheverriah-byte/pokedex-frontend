export interface PokemonBase {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export interface Stat {
  name: string;
  value: number;
}

export interface PokemonFull extends PokemonBase {
  stats: Stat[];
  cries: string;
  height: number;
  weight: number;
  description: string;
  evolutionChain: EvolutionStep[];
}

export interface EvolutionStep {
  id: number;
  name: string;
  image: string;
}
