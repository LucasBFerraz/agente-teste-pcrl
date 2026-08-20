/**
 * Output formatting.
 *
 * Two output modes:
 *   - "kv"     : key=value lines, used by get-card and move so the
 *                composite actions can parse them into $GITHUB_OUTPUT.
 *   - "json"   : single JSON document on stdout.
 *   - "table"  : human-readable rows.
 */
import type { ParsedArgs } from './cli.js';
export type OutputFormat = 'kv' | 'json' | 'table';
export declare function pickFormat(flags: ParsedArgs['flags'], defaultFormat?: OutputFormat): OutputFormat;
export declare function emitKV(records: Record<string, string | number | boolean | undefined>): void;
export declare function emitJSON(value: unknown): void;
export declare function emitTable(headers: string[], rows: string[][]): void;
