import { UNSTABLE_ToastRegion as AriaToastRegion } from "react-aria-components";

import { toastRegionCss } from "@butterpaper/components/core/toast/styles";
import { toastQueue } from "@butterpaper/contexts/NotificationContext";

import { Toast } from "./Toast";

export const ToastRegion = () => {
  return (
    <AriaToastRegion
      queue={toastQueue}
      css={toastRegionCss}
      className="react-aria-ToastRegion"
    >
      {({ toast }) => {
        return <Toast toast={toast} />;
      }}
    </AriaToastRegion>
  );
};
