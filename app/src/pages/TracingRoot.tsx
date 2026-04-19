import React from "react";
import { useParams } from "react-router";

import { TracingProvider } from "@butterpaper/contexts/TracingContext";
import { useProjectRootPath } from "@butterpaper/hooks/useProjectRootPath";
import { isProjectTab } from "@butterpaper/pages/project/constants";

export function TracingRoot({ children }: React.PropsWithChildren) {
  const { projectId } = useParams();

  if (!projectId) {
    throw new Error("projectId is required");
  }
  const { tab } = useProjectRootPath();
  if (!isProjectTab(tab)) {
    throw new Error(`Invalid tab: ${tab}`);
  }

  return (
    <TracingProvider projectId={projectId} tableId={tab || "table"}>
      {children}
    </TracingProvider>
  );
}
