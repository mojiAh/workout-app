import { addSet, Exercise, SetEntry, updateExercise } from "../domain/exercise";
import { Workout, WorkoutRepo } from "../domain/workout";
import { bindAsync } from "../common/bind";
import { Ok, Err, AsyncResult, Result } from "../common/result";


export const logSet = (
    workoutId: string,
    exerciseId: string,
    set: SetEntry,
    repo: WorkoutRepo
): AsyncResult<Workout, string> =>
    bindAsync(
        repo.load(workoutId),
        (workout) => {

            const exercise = workout.exercises.find(e => e.id === exerciseId);
            if (!exercise) return Promise.resolve(Err("exercise not found"));

            const updatedExercise = addSet(exercise, set);
            const updatedWorkout = updateExercise(workout, updatedExercise);

            return bindAsync(
                repo.save(updatedWorkout),
                () => Promise.resolve(Ok(updatedWorkout))
            )
        }
    );