import { css } from "@emotion/react";
import type { LabelProps } from "react-aria-components";

import { Label } from "@butterpaper/components";
import { ANNOTATION_INPUT_LABEL_WIDTH } from "@butterpaper/components/annotation/constants";
import { classNames } from "@butterpaper/utils/classNames";

export const AnnotationInputLabel = (props: LabelProps) => {
  return (
    <Label
      className={classNames("react-aria-Label", props.className)}
      css={css`
        max-width: ${ANNOTATION_INPUT_LABEL_WIDTH};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      `}
      {...props}
    />
  );
};
