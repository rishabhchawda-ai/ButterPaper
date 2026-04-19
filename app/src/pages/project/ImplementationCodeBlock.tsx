import { PythonBlockWithCopy } from "@butterpaper/components/code/PythonBlockWithCopy";
import { TypeScriptBlockWithCopy } from "@butterpaper/components/code/TypeScriptBlockWithCopy";
import type { ProgrammingLanguage } from "@butterpaper/types/code";

export function ImplementationCodeBlock({
  language,
  code,
}: {
  language: ProgrammingLanguage;
  code: string;
}) {
  if (language === "Python") {
    return <PythonBlockWithCopy value={code} />;
  }
  return <TypeScriptBlockWithCopy value={code} />;
}
