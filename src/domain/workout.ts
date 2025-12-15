import { Exercise } from "./exercise";
import { AsyncResult } from "../common/result";

export type Workout = {
    id: string;
    date: string;
    exercises: Exercise[];
}

interface WorkoutRepo {
    load(id: string): AsyncResult<Workout, string>
    save(workout: Workout): AsyncResult<void, string>
}