import { useMemo } from "react";

import { useTheme } from "@butterpaper/contexts";
import { getWordColor } from "@butterpaper/utils/colorUtils";

export const useWordColor = (word: string) => {
  const { theme } = useTheme();
  const color = useMemo(() => {
    return getWordColor({ word, theme });
  }, [word, theme]);
  return color;
};
