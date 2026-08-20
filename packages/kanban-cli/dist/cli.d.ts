/**
 * Tiny zero-dependency arg parser.
 *
 * Supports:
 *   --flag value
 *   --flag=value
 *   --bool-flag              (sets flag to "true")
 *   -x value
 *   positional args
 *   -- (rest as positional)
 */
export interface ParsedArgs {
    positionals: string[];
    flags: Record<string, string | boolean>;
}
export declare function parseArgs(argv: string[]): ParsedArgs;
