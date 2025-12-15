import { Exercise } from "./exercise";

export type Workout = {
    id: string;
    date: string;
    exercises: Exercise[];
}