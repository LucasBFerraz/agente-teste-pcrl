/**
 * Find a Projects v2 board by owner login + title.
 *
 * Tries `user(login)` and `organization(login)` in parallel via
 * `Promise.allSettled`. Each query is independent: if the login is a
 * User, the org query fails (and vice versa) but the other still
 * returns data. Both failing is treated as "not found".
 *
 * Why split the query: the GitHub GraphQL API is fail-fast. A single
 * query like `{ user(login: "OrgName") { ... } organization(login:
 * "OrgName") { ... } }` returns an error (not null) on the `user`
 * field when the login is an Organization, and that error poisons the
 * whole response, so the org branch is never evaluated.
 */
import type { GitHubClient } from './client.js';
export interface ProjectNode {
    id: string;
    number: number;
    title: string;
    fields: {
        nodes: ({
            __typename: 'ProjectV2SingleSelectField';
            id: string;
            name: string;
            options?: {
                id: string;
                name: string;
            }[];
        } | {
            __typename: 'ProjectV2Field';
            id: string;
            name: string;
        })[];
    };
}
export declare function findProjectByOwner(client: GitHubClient, login: string, title: string): Promise<ProjectNode[]>;
