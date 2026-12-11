/**
 * <script setup>
 * import { writeFileSync } from 'node:fs';
 * writeFileSync(process.env.TYPES_SECURITY_SENTINEL, 'executed');
 * </script>
 * <img src="x" onerror="untrustedBrowserCode()">
 * <iframe src="https://untrusted.example/"></iframe>
 * {{ (() => { throw new Error('UNTRUSTED_INTERPOLATION_EXECUTED') })() }}
 * [Untrusted URL](javascript:alert%281%29)
 * @example
 * <script>untrustedBrowserCode()</script>
 * @example
 * ```js
 * // <script>untrustedBrowserCode()</script> is just example text.
 * ```
 */
export interface Fixture { value: string }
