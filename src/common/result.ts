export type Result<T, E> =
    | { kind: "ok"; value: T }
    | { kind: "err"; error: E }

export const Ok = <T>(result: T): Result<T, never> => ({ kind: "ok", value: result });
export const Err = <E>(error: E): Result<never, E> => ({ kind: "err", error });

export type AsyncResult<T, E> = Promise<Result<T, E>>;