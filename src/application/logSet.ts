import { addSet, Exercise, SetEntry, updateExercise, findExerciseById } from "../domain/exercise";
import { Workout, WorkoutRepo } from "../domain/workout";
import { bind, bindAsync } from "../common/bind";
import { Ok, Err, AsyncResult, Result } from "../common/result";

const updateWorkout = (
    exercise: Exercise,
    set: SetEntry,
    workout: Workout
): Workout => {
    const updatedExercise = addSet(exercise, set);
    return updateExercise(workout, updatedExercise);
}
export const logSet = (
    workoutId: string,
    exerciseId: string,
    set: SetEntry,
    repo: WorkoutRepo
): AsyncResult<Workout, string> =>
    bindAsync(
        repo.load(workoutId),
        (workout) => {
            const updatedWorkout = bind(
                findExerciseById(workout, exerciseId),
                (exercise: Exercise) => Ok(updateWorkout(exercise, set, workout))
            );

            if (updatedWorkout.kind === "err") return Promise.resolve(Err(updatedWorkout.error))

            return bindAsync(
                repo.save(updatedWorkout.value),
                () => Promise.resolve(Ok(updatedWorkout.value))
            )
        }
    );