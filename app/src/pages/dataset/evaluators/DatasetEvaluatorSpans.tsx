import { graphql, useFragment } from "react-relay";

import { ProjectProvider } from "@butterpaper/contexts/ProjectContext";
import { StreamStateProvider } from "@butterpaper/contexts/StreamStateContext";
import { TracingProvider } from "@butterpaper/contexts/TracingContext";
import type { DatasetEvaluatorSpans_project$key } from "@butterpaper/pages/dataset/evaluators/__generated__/DatasetEvaluatorSpans_project.graphql";
import { SpanFilterConditionProvider } from "@butterpaper/pages/project/SpanFilterConditionContext";
import { SpansTable } from "@butterpaper/pages/project/SpansTable";

export function DatasetEvaluatorSpans({
  projectRef,
}: {
  projectRef: DatasetEvaluatorSpans_project$key;
}) {
  const data = useFragment<DatasetEvaluatorSpans_project$key>(
    graphql`
      fragment DatasetEvaluatorSpans_project on Project {
        id
        ...SpansTable_spans
      }
    `,
    projectRef
  );

  return (
    <ProjectProvider projectId={data.id}>
      <StreamStateProvider>
        <TracingProvider projectId={data.id} tableId="spans">
          <SpanFilterConditionProvider>
            <SpansTable project={data} />
          </SpanFilterConditionProvider>
        </TracingProvider>
      </StreamStateProvider>
    </ProjectProvider>
  );
}
