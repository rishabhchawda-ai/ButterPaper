import {
  ModelMenu,
  type ModelMenuProps,
} from "@butterpaper/components/generative/ModelMenu";
import { useAgentContext } from "@butterpaper/contexts/AgentContext";

export function AgentModelMenu(props: Omit<ModelMenuProps, "isDisabled">) {
  const isDisabled = useAgentContext((state) =>
    Object.values(state.chatStatusBySessionId).some(
      (status) => status === "submitted" || status === "streaming"
    )
  );

  return <ModelMenu {...props} isDisabled={isDisabled} />;
}
