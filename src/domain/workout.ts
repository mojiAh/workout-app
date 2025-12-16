import { Exercise } from "./exercise";
import { AsyncResult, Err, Ok } from "../common/result";

export type Workout = {
    id: string;
    date: string;
    exercises: Exercise[];
}

export interface WorkoutRepo {
    load(id: string): AsyncResult<Workout, string>
    save(workout: Workout): AsyncResult<void, string>
}

class InMemoryWorkoutRepo implements WorkoutRepo {
    private workouts = new Map<string, Workout>();

    load(id: string): AsyncResult<Workout, string> {
        if (!this.workouts.has(id)) return Promise.resolve(Err("not found"));
        return Promise.resolve(Ok(this.workouts.get(id)!));
    }

    save(workout: Workout): AsyncResult<void, string> {
        this.workouts.set(workout.id, workout);
        return Promise.resolve(Ok(undefined));
    }
}