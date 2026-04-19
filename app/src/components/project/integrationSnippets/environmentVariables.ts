import { BASE_URL } from "@butterpaper/config";
import type { EnvVar } from "@butterpaper/pages/project/integrationDefinitions";

import { HOSTED_ButterPaper_URL } from "../hosting";

export function getEnvironmentVariables({
  isAuthEnabled,
  isHosted,
  apiKey,
  extraEnvVars,
}: {
  isAuthEnabled: boolean;
  isHosted: boolean;
  apiKey?: string;
  extraEnvVars?: readonly EnvVar[];
}): string {
  const apiKeyValue = apiKey || "<your-api-key>";
  let vars: string;
  if (isHosted) {
    vars = `ButterPaper_CLIENT_HEADERS='api_key=${apiKeyValue}'\nButterPaper_COLLECTOR_ENDPOINT='${HOSTED_ButterPaper_URL}'`;
  } else if (isAuthEnabled) {
    vars = `ButterPaper_API_KEY='${apiKeyValue}'\nButterPaper_COLLECTOR_ENDPOINT='${BASE_URL}'`;
  } else {
    vars = `ButterPaper_COLLECTOR_ENDPOINT='${BASE_URL}'`;
  }
  if (extraEnvVars?.length) {
    vars += "\n" + extraEnvVars.map((v) => `${v.name}='${v.value}'`).join("\n");
  }
  return vars;
}
