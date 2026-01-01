
export interface Character {
  id: string;
  name: string;
}

export interface GameClass {
  id: string;
  name: string;
}

export type LevelData = Record<string, Record<string, number>>; // charId -> classId -> level

export interface ProgressState {
  characters: Character[];
  levels: LevelData;
}
