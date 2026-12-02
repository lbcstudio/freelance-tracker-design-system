import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { checkPattern } from "../../ds/search";

export default defineTool({
  name: "check_pattern",
  title: "Check pattern",
  description: "Before coding new UI, describe it here to check whether a matching component or view pattern already exists.",
  inputSchema: { description: z.string().min(1).describe("What you plan to build, e.g. 'pigułka statusu zadania' or 'progress bar for project budget'.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ description }) => {
    const r = checkPattern(description);
    const text = [
      r.recommendation,
      r.components.length ? "Components: " + r.components.map((c) => `${c.name} (${c.score})`).join(", ") : "",
      r.patterns.length ? "Patterns: " + r.patterns.map((p) => `${p.name} (${p.score}) → ${p.classes}`).join("; ") : "",
    ].filter(Boolean).join("\n");
    return {
      content: [{ type: "text", text }],
      structuredContent: { exists: r.exists, recommendation: r.recommendation, components: r.components.map((c) => ({ ...c })), patterns: r.patterns.map((p) => ({ ...p, useComponents: [...p.useComponents] })) },
    };
  },
});
