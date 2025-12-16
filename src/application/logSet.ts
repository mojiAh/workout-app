import { addSet, Exercise, SetEntry, updateExercise, findExerciseById } from "../domain/exercise";
import { Workout, WorkoutRepo } from "../domain/workout";
import { Ok, AsyncResult } from "../common/result";

const updateWorkout = (
    exercise: Exercise,
    set: SetEntry,
    workout: Workout
): Workout => {
    const updatedExercise = addSet(exercise, set);
    return updateExercise(workout, updatedExercise);
}
export const logSet = async (
    workoutId: string,
    exerciseId: string,
    set: SetEntry,
    repo: WorkoutRepo
): AsyncResult<Workout, string> => {
    const workoutResult = await repo.load(workoutId);
    if (workoutResult.kind === "err") return workoutResult;

    const exerciseResult = findExerciseById(workoutResult.value, exerciseId);
    if (exerciseResult.kind === "err") return exerciseResult;

    const updatedWorkout = updateWorkout(
        exerciseResult.value,
        set,
        workoutResult.value
    );

    const saveResult = await repo.save(updatedWorkout);
    if (saveResult.kind === "err") return saveResult;

    return Ok(updatedWorkout);
};
