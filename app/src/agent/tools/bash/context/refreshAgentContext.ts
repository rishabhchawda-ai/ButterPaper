import { replaceBashToolButterPaperContext } from "@butterpaper/agent/tools/bash/bashToolSessionRegistry";
import { generatePageContextFiles } from "@butterpaper/agent/tools/bash/context/filesystem/generatePageContextFiles";
import type {
  AgentContextRefreshReason,
  AgentPageContext,
} from "@butterpaper/agent/tools/bash/context/pageContextTypes";

type RefreshAgentSessionContextOptions = {
  sessionId: string | null;
  pageContext: AgentPageContext;
  refreshReason: AgentContextRefreshReason;
  canReplaceButterPaperContext?: () => boolean;
};

export async function refreshAgentSessionContext({
  sessionId,
  pageContext,
  refreshReason,
  canReplaceButterPaperContext,
}: RefreshAgentSessionContextOptions) {
  const result = await generatePageContextFiles({
    pageContext,
    refreshReason,
  });

  if (canReplaceButterPaperContext && !canReplaceButterPaperContext()) {
    return result;
  }

  await replaceBashToolButterPaperContext(sessionId, result.files);

  return result;
}
