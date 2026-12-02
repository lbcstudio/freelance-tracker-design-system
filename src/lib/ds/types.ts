export type PropDoc = { name: string; type: string; default?: string; description: string };
export type SwiftPropMap = { react: string; swift: string; type: string; default?: string; note?: string };
export type StateName = "Normal" | "Hover" | "Active" | "Focus" | "Disabled";

export type ComponentDoc = {
  name: string;
  category: string;
  description: string;
  tags: string[];
  file: string;
  importStatement: string;
  signature: string;
  props: PropDoc[];
  classes: string[];
  tokens: string[];
  states: Partial<Record<StateName, string>>;
  dos: string[];
  donts: string[];
  swiftui: { view: string; structure: string; props: SwiftPropMap[]; snippet: string };
};

export type PatternDoc = {
  name: string;
  description: string;
  tags: string[];
  useComponents: string[];
  classes: string;
  where: string;
};
