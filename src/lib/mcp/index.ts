import { defineMcp } from "@lovable.dev/mcp-js";
import searchComponents from "./tools/search-components";
import getComponent from "./tools/get-component";
import getTokens from "./tools/get-tokens";
import checkPattern from "./tools/check-pattern";

export default defineMcp({
  name: "freelancetracker-design-system",
  title: "FreelanceTracker Design System",
  version: "0.1.0",
  instructions:
    "Single source of truth for FreelanceTracker UI. Before writing UI code: call check_pattern with what you want to build, then search_components / get_component for imports, props and DO/DON'T rules, and get_tokens for colors, radius and typography. Never hard-code colors; use tokens.",
  tools: [searchComponents, getComponent, getTokens, checkPattern],
});
