import { graphql, loadQuery } from "react-relay";

import RelayEnvironment from "@butterpaper/RelayEnvironment";

import type { settingsAnnotationsPageLoaderQuery } from "./__generated__/settingsAnnotationsPageLoaderQuery.graphql";

export const settingsAnnotationsPageLoaderGql = graphql`
  query settingsAnnotationsPageLoaderQuery {
    ...SettingsAnnotationsPageFragment
  }
`;

export function settingsAnnotationsPageLoader() {
  return loadQuery<settingsAnnotationsPageLoaderQuery>(
    RelayEnvironment,
    settingsAnnotationsPageLoaderGql,
    {}
  );
}

export type SettingsAnnotationsPageLoaderType = ReturnType<
  typeof settingsAnnotationsPageLoader
>;
