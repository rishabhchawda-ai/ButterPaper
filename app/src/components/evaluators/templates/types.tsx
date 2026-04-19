import type { ClassificationEvaluatorAnnotationConfig } from "@butterpaper/types";

export type LLMEvaluatorTemplate = Readonly<{
  systemPrompt: string;
  userPrompt: string;
  outputConfigs: readonly ClassificationEvaluatorAnnotationConfig[];
}>;
