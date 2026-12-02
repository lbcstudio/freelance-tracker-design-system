import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { findComponent, GLOBAL_DONTS } from "../../ds/components";

export default defineTool({
  name: "get_component",
  title: "Get component",
  description: "Get a component's TypeScript import and signature, props table, classes, tokens, states, DO/DON'T rules and SwiftUI equivalent.",
  inputSchema: { name: z.string().min(1).describe("Exact component name, e.g. 'Segmented' or 'BudgetBar'.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ name }) => {
    const c = findComponent(name);
    if (!c) throw new ToolError(`Unknown component "${name}". Use search_components to find names.`);
    const component = {
      name: c.name,
      category: c.category,
      description: c.description,
      file: c.file,
      importStatement: c.importStatement,
      signature: c.signature,
      props: c.props.map((p) => ({ name: p.name, type: p.type, default: p.default ?? null, description: p.description })),
      classes: c.classes,
      tokens: c.tokens,
      states: { ...c.states },
      dos: c.dos,
      donts: [...c.donts, ...GLOBAL_DONTS],
      swiftui: { view: c.swiftui.view, structure: c.swiftui.structure, props: c.swiftui.props.map((p) => ({ react: p.react, swift: p.swift, type: p.type, default: p.default ?? null, note: p.note ?? null })), snippet: c.swiftui.snippet },
    };
    const text = [
      `# ${c.name} (${c.category})`, c.description, "", c.importStatement, "", "```ts", c.signature, "```", "",
      "Props:", ...c.props.map((p) => `- ${p.name}: ${p.type}${p.default ? ` = ${p.default}` : ""} — ${p.description}`), "",
      "Classes: " + c.classes.join(" | "), "Tokens: " + c.tokens.join(", "), "",
      "States:", ...Object.entries(c.states).map(([k, v]) => `- ${k}: ${v}`), "",
      "DO:", ...c.dos.map((d) => `- ${d}`), "DON'T:", ...component.donts.map((d) => `- ${d}`), "",
      `SwiftUI: ${c.swiftui.view} — ${c.swiftui.structure}`, "```swift", c.swiftui.snippet, "```",
    ].join("\n");
    return { content: [{ type: "text", text }], structuredContent: { component } };
  },
});
