export function getMastraCodeTypescript({
  projectName,
}: {
  projectName: string;
}): string {
  return `import { ButterPaperExporter } from "@mastra/ButterPaper";
import { Agent } from "@mastra/core/agent";
import { Mastra } from "@mastra/core/mastra";
import { Observability } from "@mastra/observability";
import { openai } from "@ai-sdk/openai";

const agent = new Agent({
  name: "Assistant",
  instructions: "You are a helpful assistant.",
  model: openai("gpt-4o-mini"),
});

const mastra = new Mastra({
  agents: { agent },
  observability: new Observability({
    configs: {
      ButterPaper: {
        serviceName: "${projectName}",
        exporters: [
          new ButterPaperExporter({
            endpoint: \`\${process.env.ButterPaper_COLLECTOR_ENDPOINT}/v1/traces\`,
            projectName: "${projectName}",
          }),
        ],
      },
    },
  }),
});

// Run via: mastra dev`;
}
