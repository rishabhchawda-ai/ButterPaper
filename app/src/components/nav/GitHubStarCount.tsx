import { format } from "d3-format";
import { useEffect, useState } from "react";

import { Counter } from "@butterpaper/components";

export function GitHubStarCount() {
  const [starCount, setStarCountText] = useState<string>("--");

  useEffect(() => {
    fetch("https://api.github.com/repos/ButterPaper/ButterPaper")
      .then((response) => response.json())
      .then((data) => {
        setStarCountText(format(".2s")(data.stargazers_count));
      });
  }, []);

  return <Counter>{starCount}</Counter>;
}
