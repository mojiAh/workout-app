import { AsyncResult, Result } from "./result";

export const bind = <T, E, U>(
    result: Result<T, E>,
    fn: (value: T) => Result<U, E>
): Result<U, E> => {
    return result.kind === "ok" ? fn(result.value) : result;
}

export const bindAsync = async <T, E, U>(
    result: AsyncResult<T, E>,
    fn: (value: T) => AsyncResult<U, E>
): AsyncResult<U, E> => {
    const r = await result;
    return r.kind === "ok" ? fn(r.value) : r;
}