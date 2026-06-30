export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';

export interface Character {
  id: string;
  name: string;
  status: CharacterStatus;
  species: string;
  image: string;
}

export interface PageInfo {
  /** Número de la siguiente página, o null si es la última. */
  next: number | null;
}

export interface CharactersData {
  characters: {
    info: PageInfo;
    results: Character[];
  };
}

export interface CharactersVars {
  page?: number;
  name?: string;
}
