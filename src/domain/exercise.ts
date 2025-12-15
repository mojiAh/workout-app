export type SetEntry = {
    weight: number;
    reps: number;
}

export type Exercise = {
    id: string;
    name: string;
    sets: SetEntry[];
}

