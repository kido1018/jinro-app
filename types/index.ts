// types/index.ts
export type Player = {
    id: string;
    name: string;
    role: string | null;
    knowledge?: {
      teammates?: string[];
      knownVillager?: string;
    };
  };