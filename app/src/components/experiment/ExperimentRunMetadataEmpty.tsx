import { Flex } from "@butterpaper/components";
import { TokenCosts, TokenCount } from "@butterpaper/components/trace";
import { LatencyText } from "@butterpaper/components/trace/LatencyText";

export function ExperimentRunMetadataEmpty() {
  return (
    <Flex direction="row" gap="size-100">
      <LatencyText size="S" latencyMs={null} />
      <TokenCount size="S">{null}</TokenCount>
      <TokenCosts size="S">{null}</TokenCosts>
    </Flex>
  );
}
