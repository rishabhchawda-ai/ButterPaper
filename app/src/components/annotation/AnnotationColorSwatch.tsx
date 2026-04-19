import { ColorSwatch } from "@butterpaper/components/color/ColorSwatch";
import type { SizingProps } from "@butterpaper/components/core/types";
import { useWordColor } from "@butterpaper/hooks/useWordColor";

export function AnnotationColorSwatch({
  annotationName,
  ...sizingProps
}: {
  annotationName: string;
} & SizingProps) {
  const color = useWordColor(annotationName);
  return <ColorSwatch color={color} {...sizingProps} />;
}
