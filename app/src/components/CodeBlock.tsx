import { PythonBlock, TypeScriptBlock } from "@butterpaper/components/code";
import type { ProgrammingLanguage } from "@butterpaper/types/code";
import { assertUnreachable } from "@butterpaper/typeUtils";

export function CodeBlock({
  language,
  value,
}: {
  language: ProgrammingLanguage;
  value: string;
}) {
  switch (language) {
    case "Python":
      return <PythonBlock value={value} basicSetup={{ lineNumbers: true }} />;
    case "TypeScript":
      return (
        <TypeScriptBlock value={value} basicSetup={{ lineNumbers: true }} />
      );
    default:
      assertUnreachable(language);
  }
}
