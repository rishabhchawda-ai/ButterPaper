import type { ConcreteRequest, GraphQLTaggedNode } from "relay-runtime";

import { ButterPaper_ROOT } from "@butterpaper/agent/tools/bash/context/filesystem/pathConstants";

import type { GeneratedContextFile } from "../types";

export const ButterPaper_GQL_GUIDE = `# ButterPaper-gql

Use \`ButterPaper-gql\` to execute GraphQL operations against ButterPaper from the bash sandbox.
This command is built into the bash environment; you can execute it directly.
Run \`ButterPaper-gql --help\` to see current permissions and usage.

Tips:
- Prefer \`node(id: ...)\` with inline fragments when page context already gives you an entity id.
- Use page context and any route-specific recipe files to find likely ids and entrypoints.
- Verify argument names and enum values in \`${ButterPaper_ROOT}/graphql/schema.json\` before guessing.
- Use \`--data-only\` when piping into \`jq\`.
- Use \`--output\` for larger results you want to inspect in multiple steps.

Examples:

\`\`\`bash
ButterPaper-gql '{ projects { edges { node { name } } } }' | jq '.data'
cat query.graphql | ButterPaper-gql --vars '{"id":"UHJvamVjdDox"}' --data-only
ButterPaper-gql query.graphql --vars-file vars.json | jq '.data'
ButterPaper-gql big-query.graphql --output /home/user/workspace/result.json
\`\`\`

Notes:
- Allowed operation types (queries, mutations) depend on runtime permissions. The tool reports its current permissions on stderr with every invocation and in its --help output.
- Subscriptions are never supported.
- Large responses may spill to a workspace file unless you pass \`--stdout\`.
- The GraphQL schema introspection is available at \`${ButterPaper_ROOT}/graphql/schema.json\`.
`;

export function formatJsonBlock(value: unknown) {
  return JSON.stringify(value, null, 2);
}

export function getGraphqlRequestText(
  request: GraphQLTaggedNode,
  requestName: string
) {
  const text = (request as ConcreteRequest).params.text;

  if (!text) {
    throw new Error(
      `Relay request ${requestName} did not include printable text`
    );
  }

  return `${text}\n`;
}

export function createGraphqlContextFile({
  path,
  request,
  requestName,
}: {
  path: string;
  request: GraphQLTaggedNode;
  requestName: string;
}): GeneratedContextFile {
  return {
    path,
    content: getGraphqlRequestText(request, requestName),
  };
}

export function createJsonContextFile({
  path,
  value,
}: {
  path: string;
  value: unknown;
}): GeneratedContextFile {
  return {
    path,
    content: `${formatJsonBlock(value)}\n`,
  };
}
