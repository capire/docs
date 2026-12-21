/** Callable documentation. */
export declare const generic: <T extends { id: string } = { id: string }>(items: readonly T[], limit?: number, ...extra: string[]) => Promise<T[]>
export declare let lambda: (a: number, b: number) => number
export const arrow = (a: number, b: number): number => a + b
export let expression = function (a: number, b: number): number { return a + b }
export declare const overloaded: { (value: string): string; (value: number): number }
export declare const withProperties: { (value: number): number; helper: string }
export declare const constructor: new () => { id: string }
export declare const count: number
export type Handler = (value: number) => number
export declare const aliased: Handler
/** @see {@link lambda} */
export declare function usesLambda(value: typeof lambda): number
