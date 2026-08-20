import { GitHubClient, requireToken } from '../graphql/client.js';
import { VIEWER_LOGIN } from '../graphql/queries.js';
import { emitJSON, emitKV, pickFormat } from '../output.js';
export async function handleWhoami(_rest, flags) {
    const client = new GitHubClient({ token: requireToken() });
    const data = await client.graphql(VIEWER_LOGIN);
    const format = pickFormat(flags, 'kv');
    if (format === 'json') {
        emitJSON({ login: data.viewer.login });
    }
    else {
        emitKV({ login: data.viewer.login });
    }
}
//# sourceMappingURL=whoami.js.map