import { useFeatureFlag } from "@butterpaper/contexts/FeatureFlagsContext";
import { usePreferencesContext } from "@butterpaper/contexts/PreferencesContext";

export function useAssistantAgentEnabled() {
  const isAgentsFeatureEnabled = useFeatureFlag("agents");
  const isAssistantAgentEnabled = usePreferencesContext(
    (state) => state.isAssistantAgentEnabled
  );
  return isAgentsFeatureEnabled && isAssistantAgentEnabled;
}
