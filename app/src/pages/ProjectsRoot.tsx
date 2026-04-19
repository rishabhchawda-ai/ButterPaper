import { Outlet } from "react-router";

import { TimeRangeProvider } from "@butterpaper/components/datetime";

export function ProjectsRoot() {
  return (
    <TimeRangeProvider>
      <Outlet />
    </TimeRangeProvider>
  );
}
