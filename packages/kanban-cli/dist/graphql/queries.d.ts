/**
 * GraphQL operations for Projects v2.
 *
 * Conventions:
 *   - All fragments are inlined per query to keep things simple.
 *   - Single-select options are matched by name (case-insensitive).
 *   - When an issue lives on multiple projects, we pick the project
 *     that matches `projectTitle` (case-insensitive substring).
 *
 * Note: We split the "find project by owner" query into two —
 * one for `user`, one for `organization`. The GitHub GraphQL API is
 * fail-fast: a query like `{ user(login: "OrgName") { ... } }` returns
 * an error (not null) when the login is an Organization, and that error
 * propagates to the whole response, so a single combined query would
 * also fail when the caller passes an org login. Use the
 * `findProjectByOwner` helper (in `./find-project.ts`) to query both
 * in parallel and merge results safely.
 */
export declare const FIND_USER_PROJECT = "\n  query FindUserProject($login: String!, $title: String!) {\n    user(login: $login) {\n      projectsV2(first: 20, query: $title) {\n        nodes {\n          id\n          number\n          title\n          \n  fields(first: 50) {\n    nodes {\n      __typename\n      ... on ProjectV2SingleSelectField {\n        id\n        name\n        options {\n          id\n          name\n        }\n      }\n      ... on ProjectV2Field {\n        id\n        name\n      }\n    }\n  }\n\n        }\n      }\n    }\n  }\n";
export declare const FIND_ORG_PROJECT = "\n  query FindOrgProject($login: String!, $title: String!) {\n    organization(login: $login) {\n      projectsV2(first: 20, query: $title) {\n        nodes {\n          id\n          number\n          title\n          \n  fields(first: 50) {\n    nodes {\n      __typename\n      ... on ProjectV2SingleSelectField {\n        id\n        name\n        options {\n          id\n          name\n        }\n      }\n      ... on ProjectV2Field {\n        id\n        name\n      }\n    }\n  }\n\n        }\n      }\n    }\n  }\n";
export declare const GET_ISSUE_CARD = "\n  query GetIssueCard($issueNodeId: ID!) {\n    node(id: $issueNodeId) {\n      ... on Issue {\n        id\n        number\n        title\n        body\n        url\n        labels(first: 30) {\n          nodes { name }\n        }\n        projectItems(first: 20) {\n          nodes {\n            id\n            project { id number title }\n            fieldValues(first: 50) {\n              nodes {\n                __typename\n                ... on ProjectV2ItemFieldSingleSelectValue {\n                  name\n                  optionId\n                  field {\n                    ... on ProjectV2SingleSelectField { id name }\n                    ... on ProjectV2Field { id name }\n                  }\n                }\n                ... on ProjectV2ItemFieldTextValue {\n                  text\n                  field { ... on ProjectV2Field { id name } }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n";
export declare const UPDATE_ITEM_STATUS = "\n  mutation UpdateItemStatus($projectId: ID!, $itemId: ID!, $fieldId: ID!, $optionId: String!) {\n    updateProjectV2ItemFieldValue(\n      input: {\n        projectId: $projectId\n        itemId: $itemId\n        fieldId: $fieldId\n        value: { singleSelectOptionId: $optionId }\n      }\n    ) {\n      projectV2Item { id }\n    }\n  }\n";
export declare const LIST_ITEMS_IN_STATUS = "\n  query ListItemsInStatus(\n    $projectId: ID!\n    $fieldId: ID!\n    $optionId: String!\n    $cursor: String\n  ) {\n    node(id: $projectId) {\n      ... on ProjectV2 {\n        items(first: 50, after: $cursor) {\n          pageInfo { hasNextPage endCursor }\n          nodes {\n            id\n            type\n            content {\n              __typename\n              ... on Issue {\n                id\n                number\n                title\n                url\n                state\n                labels(first: 20) { nodes { name } }\n              }\n              ... on PullRequest {\n                id\n                number\n                title\n                url\n                state\n              }\n              ... on DraftIssue {\n                id\n                title\n              }\n            }\n            fieldValues(first: 50) {\n              nodes {\n                __typename\n                ... on ProjectV2ItemFieldSingleSelectValue {\n                  optionId\n                  name\n                  field { ... on ProjectV2SingleSelectField { id name } }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n";
export declare const VIEWER_LOGIN = "\n  query ViewerLogin {\n    viewer { login }\n  }\n";
