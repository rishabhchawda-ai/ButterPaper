import { useMemo } from "react";

import { useMatchesWithCrumb } from "@butterpaper/hooks/useMatchesWithCrumb";

export function NavTitle() {
  const matchesWithCrumb = useMatchesWithCrumb();

  const titleText = useMemo(
    () =>
      matchesWithCrumb
        .map((match) => match.handle.crumb(match.loaderData))
        .reverse()
        .join(" - ") || "ButterPaper",
    [matchesWithCrumb]
  );
  return <title>{titleText}</title>;
}
