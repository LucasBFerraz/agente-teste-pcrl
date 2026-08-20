import type { ParsedArgs } from '../cli.js';
/**
 * Post a comment on an issue. Uses the REST API — this command does not
 * touch Projects, so a `GITHUB_TOKEN` with `issues: write` is sufficient.
 */
export declare function handleComment(rest: string[], flags: ParsedArgs['flags']): Promise<void>;
