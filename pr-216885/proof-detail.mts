import { buildDeveloperInstructions } from "/home/code/github/openclaw-wt-216885/extensions/codex/src/app-server/thread-prompt.ts";
import { createCodexDynamicToolSpecs, projectCodexDynamicTools } from "/home/code/github/openclaw-wt-216885/extensions/codex/src/app-server/dynamic-tool-catalog.ts";

const params = { type: "object" as const, properties: {} };
const core = Array.from({ length: 52 }, (_, i) => `core_tool_${i}`);

// collision shape: 52 core + 1 MCP server named "openclaw" with 200 tools
const dynamicTools = createCodexDynamicToolSpecs({
  entries: projectCodexDynamicTools([
    { name: "message", description: "message", parameters: params },
    ...core.map((name) => ({ name, description: name, parameters: params })),
    ...Array.from({ length: 200 }, (_, i) => ({
      name: `openclaw__op_${i}`,
      description: "op",
      parameters: params,
    })),
  ]).tools,
  loading: "searchable" as const,
});

const instructions = buildDeveloperInstructions(
  { config: {}, agentId: "main", sessionKey: "agent:main:dashboard:task", modelId: "test", promptMode: "full" },
  { nativeCodeModeEnabled: true, dynamicTools },
);
const line = instructions.split("\n").find((e) => e.startsWith("Deferred searchable")) ?? "";
console.log("bytes:", Buffer.byteLength(line, "utf8"));
console.log("coreVisible:", core.filter((n) => line.includes(`openclaw.${n}`)).length, "/ 52");
console.log("messageVisible:", line.includes("openclaw.message"));
console.log("openclaw__op_0 visible:", line.includes("openclaw__op_0"));
console.log("openclaw (200 tools) summary:", line.includes("openclaw (200 tools)"));
console.log("openclaw (252 tools) summary:", line.includes("openclaw (252 tools)"));
console.log("full line length:", line.length);
console.log("line:", line);
