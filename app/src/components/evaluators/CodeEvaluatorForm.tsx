import { useShallow } from "zustand/react/shallow";

import { ContainsEvaluatorForm } from "@butterpaper/components/evaluators/ContainsEvaluatorForm";
import { ExactMatchEvaluatorForm } from "@butterpaper/components/evaluators/ExactMatchEvaluatorForm";
import { JSONDistanceEvaluatorForm } from "@butterpaper/components/evaluators/JSONDistanceEvaluatorForm";
import { LevenshteinDistanceEvaluatorForm } from "@butterpaper/components/evaluators/LevenshteinDistanceEvaluatorForm";
import { RegexEvaluatorForm } from "@butterpaper/components/evaluators/RegexEvaluatorForm";
import { useEvaluatorStore } from "@butterpaper/contexts/EvaluatorContext";

export const CodeEvaluatorForm = () => {
  const { evaluatorKind, isBuiltin, builtInEvaluatorName } = useEvaluatorStore(
    useShallow((state) => ({
      evaluatorKind: state.evaluator.kind,
      isBuiltin: state.evaluator.isBuiltin,
      builtInEvaluatorName: state.evaluator.globalName,
      evaluatorMappingSource: state.evaluatorMappingSource,
    }))
  );
  if (evaluatorKind !== "BUILTIN") {
    throw new Error("CodeEvaluatorForm called for non-BUILTIN evaluator");
  }
  if (isBuiltin && builtInEvaluatorName) {
    switch (builtInEvaluatorName.toLowerCase()) {
      case "contains": {
        return <ContainsEvaluatorForm />;
      }
      case "exact_match": {
        return <ExactMatchEvaluatorForm />;
      }
      case "regex": {
        return <RegexEvaluatorForm />;
      }
      case "levenshtein_distance": {
        return <LevenshteinDistanceEvaluatorForm />;
      }
      case "json_distance": {
        return <JSONDistanceEvaluatorForm />;
      }
    }
  }
  throw new Error(
    "Unknown built-in evaluator or code evaluator not implemented"
  );
};
