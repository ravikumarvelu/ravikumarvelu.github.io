import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { renderStaticFallback } from "./src/components/StaticFallback.jsx";
import { renderDocumentMetadata } from "./src/components/documentMetadata.jsx";

function validateResumeUrl(value) {
  if (!value) {
    return "";
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("VITE_RESUME_URL must be an absolute HTTP or HTTPS URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("VITE_RESUME_URL must use HTTP or HTTPS.");
  }

  return url.href;
}

function escapeHtmlAttribute(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const resumeUrl = validateResumeUrl(env.VITE_RESUME_URL);
  const staticPortfolioContent = {
    name: "static-portfolio-content",
    transformIndexHtml(html) {
      const rootMarkup = '<div id="root"></div>';
      if (!html.includes(rootMarkup)) {
        throw new Error("Missing React mount point in index.html.");
      }

      const headClose = "</head>";
      if (!html.includes(headClose)) {
        throw new Error("Missing document head in index.html.");
      }

      const htmlWithMetadata = html.replace(
        headClose,
        `    ${renderDocumentMetadata()}\n  ${headClose}`,
      );

      return htmlWithMetadata.replace(
        rootMarkup,
        `<noscript>${renderStaticFallback(resumeUrl)}</noscript>${rootMarkup}`,
      );
    },
  };

  return {
    plugins: [react(), staticPortfolioContent],
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.js",
      coverage: {
        provider: "v8",
        reporter: ["text", "json-summary", "html"],
        reportsDirectory: "coverage",
      },
    },
  };
});
