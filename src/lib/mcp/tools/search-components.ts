import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { COMPONENTS } from "../../ds/components";
import { searchComponents } from "../../ds/search";

export default defineTool({
  name: "search_components",
  title: "Search components",
  description: "Search FreelanceTracker design-system components by name, category, purpose or Polish/English keyword. Empty query lists all.",
  inputSchema: { query: z.string().describe("Keywords, e.g. 'status badge', 'wybór daty', 'budżet'. Empty string lists everything.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }) => {
    const hits = query.trim() ? searchComponents(query).map((r) => r.doc) : COMPONENTS;
    const results = hits.map((c) => ({ name: c.name, category: c.category, description: c.description, importStatement: c.importStatement }));
    const text = results.length
      ? results.map((r) => `${r.name} [${r.category}] – ${r.description}\n  ${r.importStatement}`).join("\n")
      : "No matching components. Try check_pattern or a broader query.";
    return { content: [{ type: "text", text }], structuredContent: { results } };
  },
});
