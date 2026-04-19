import type { ColorValue } from "@butterpaper/components/core/types";
import { assertUnreachable } from "@butterpaper/typeUtils";

import type { SpanStatusCodeType } from "./types";

export function useSpanStatusCodeColor(
  statusCode: SpanStatusCodeType
): ColorValue {
  switch (statusCode) {
    case "OK":
      return "success";

    case "ERROR":
      return "danger";
      break;
    case "UNSET":
      return "gray-500";
    default:
      assertUnreachable(statusCode);
  }
}
