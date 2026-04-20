import { tmpdir } from "node:os";
import path from "node:path";

import ghpages from "gh-pages";

process.env.CACHE_DIR = path.join(tmpdir(), "gh-pages-cache");

ghpages.publish(
  "dist",
  {
    branch: "gh-pages",
    message: "Deploy GitHub Pages",
    nojekyll: true,
  },
  (error) => {
    if (error) {
      console.error(error);
      process.exit(1);
    }

    console.log("Deployment completed.");
  },
);