import { graphql, loadQuery } from "react-relay";

import type { settingsPromptsPageLoaderQuery } from "@butterpaper/pages/settings/prompts/__generated__/settingsPromptsPageLoaderQuery.graphql";
import RelayEnvironment from "@butterpaper/RelayEnvironment";

export const settingsPromptsPageLoaderGql = graphql`
  query settingsPromptsPageLoaderQuery {
    ...PromptLabelsSettingsCardFragment
  }
`;

export function settingsPromptsPageLoader() {
  return loadQuery<settingsPromptsPageLoaderQuery>(
    RelayEnvironment,
    settingsPromptsPageLoaderGql,
    {}
  );
}

export type SettingsPromptsPageLoaderType = ReturnType<
  typeof settingsPromptsPageLoader
>;
