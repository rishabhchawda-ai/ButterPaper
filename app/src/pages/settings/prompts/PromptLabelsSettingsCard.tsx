import { graphql, useFragment } from "react-relay";

import { Card } from "@butterpaper/components";
import { NewPromptLabelButton } from "@butterpaper/components/prompt/NewPromptLabelButton";
import { PromptLabelsTable } from "@butterpaper/pages/settings/prompts/PromptLabelsTable";

import type { PromptLabelsSettingsCardFragment$key } from "./__generated__/PromptLabelsSettingsCardFragment.graphql";

export function PromptLabelsSettingsCard({
  query,
}: {
  query: PromptLabelsSettingsCardFragment$key;
}) {
  const data = useFragment<PromptLabelsSettingsCardFragment$key>(
    graphql`
      fragment PromptLabelsSettingsCardFragment on Query {
        ...PromptLabelsTableFragment
      }
    `,
    query
  );

  return (
    <Card title="Prompt Labels" extra={<NewPromptLabelButton />}>
      <PromptLabelsTable query={data} />
    </Card>
  );
}
