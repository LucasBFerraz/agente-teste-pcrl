import { FIND_USER_PROJECT, FIND_ORG_PROJECT } from './queries.js';
export async function findProjectByOwner(client, login, title) {
    const [userResult, orgResult] = await Promise.allSettled([
        client.graphql(FIND_USER_PROJECT, { login, title }),
        client.graphql(FIND_ORG_PROJECT, { login, title }),
    ]);
    const projects = [];
    if (userResult.status === 'fulfilled') {
        projects.push(...(userResult.value.user?.projectsV2.nodes ?? []));
    }
    if (orgResult.status === 'fulfilled') {
        projects.push(...(orgResult.value.organization?.projectsV2.nodes ?? []));
    }
    return projects;
}
//# sourceMappingURL=find-project.js.map