import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { COLOR_TOKENS, OTHER_TOKENS, TOKEN_CATEGORIES } from "../../ds/tokens";

export default defineTool({
  name: "get_tokens",
  title: "Get tokens",
  description: `List design tokens (CSS variable, value, Tailwind usage). Optional category: ${TOKEN_CATEGORIES.join(", ")}.`,
  inputSchema: { category: z.string().optional().describe(`One of: ${TOKEN_CATEGORIES.join(", ")}. Omit for all.`) },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ category }) => {
    if (category && !TOKEN_CATEGORIES.includes(category as (typeof TOKEN_CATEGORIES)[number])) {
      throw new ToolError(`Unknown category "${category}". Expected one of: ${TOKEN_CATEGORIES.join(", ")}.`);
    }
    const all = [
      ...COLOR_TOKENS.map((t) => ({ category: t.category as string, name: `--${t.name}`, value: t.value, usage: t.tailwind, description: t.description })),
      ...OTHER_TOKENS.map((t) => ({ category: t.category as string, name: t.name, value: t.value, usage: t.usage, description: t.description })),
    ];
    const tokens = category ? all.filter((t) => t.category === category) : all;
    const text = tokens.map((t) => `[${t.category}] ${t.name}: ${t.value} → ${t.usage} — ${t.description}`).join("\n");
    return { content: [{ type: "text", text }], structuredContent: { tokens } };
  },
});
