import type { ReactNode } from "react";

import { View } from "@butterpaper/components/core/view";

export function PaddedCell({ children }: { children: ReactNode }) {
  return (
    <View paddingX="size-200" paddingY="size-100">
      {children}
    </View>
  );
}
