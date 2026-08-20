/**
 * Thin GraphQL client for the GitHub v4 API.
 *
 * No external deps — uses Node 20's built-in fetch.
 *
 * The token passed in MUST have Projects v2 access. `GITHUB_TOKEN` does
 * not. The CLI does not enforce this; it surfaces server errors as-is
 * (with a hint) so the caller can diagnose.
 */
export interface GraphQLError {
    message: string;
    type?: string;
    path?: (string | number)[];
}
export declare class GitHubGraphQLError extends Error {
    readonly errors: GraphQLError[];
    constructor(message: string, errors: GraphQLError[]);
}
export interface GraphQLResponse<T> {
    data?: T;
    errors?: GraphQLError[];
}
export interface ClientOptions {
    token: string;
    apiUrl?: string;
    fetchImpl?: typeof fetch;
}
export declare class GitHubClient {
    private readonly token;
    private readonly apiUrl;
    private readonly fetchImpl;
    constructor(opts: ClientOptions);
    graphql<T>(query: string, variables?: Record<string, unknown>): Promise<T>;
    rest<T>(method: string, path: string, body?: unknown): Promise<T>;
    private hintFor;
}
export declare function requireToken(): string;
