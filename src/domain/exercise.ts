import { Workout } from "./workout";
export type SetEntry = {
    weight: number;
    reps: number;
}

export type Exercise = {
    id: string;
    name: string;
    sets: SetEntry[];
}

export const addSet = (exercise: Exercise, set: SetEntry): Exercise => {
    return {
        ...exercise,
        sets: [...exercise.sets, set]
    }
};

export const updateSet = (exercise: Exercise, index: number, set: SetEntry): Exercise => {
    return {
        ...exercise,
        sets: exercise.sets.map((s, i) => i === index ? set : s)
    }
};

export const addExercise = (workout: Workout, exercise: Exercise): Workout => {
    return {
        ...workout,
        exercises: [...workout.exercises, exercise]
    }
};

export const updateExercise = (workout: Workout, exercise: Exercise): Workout => {
    return {
        ...workout,
        exercises: workout.exercises.map(e => e.id === exercise.id ? exercise : e)
    }
};

