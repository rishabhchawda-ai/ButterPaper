import { Outlet } from "react-router";

import { TimeRangeProvider } from "@butterpaper/components/datetime";

export function DashboardsRoot() {
  return (
    <TimeRangeProvider>
      <Outlet />
    </TimeRangeProvider>
  );
}
