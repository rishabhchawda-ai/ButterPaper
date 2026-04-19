import { Navigate } from "react-router";

import { useProjectContext } from "@butterpaper/contexts/ProjectContext";

export const ProjectIndexPage = () => {
  const defaultTab = useProjectContext((state) => state.defaultTab);
  return <Navigate to={defaultTab} replace />;
};
