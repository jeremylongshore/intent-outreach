import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const skill = readFileSync(resolve(import.meta.dirname, "../skills/intent-outreach/SKILL.md"), "utf8");

// io-k3l.21: an unrelated request reached list_connectors, and a wait reply was treated as scope.
describe("scope gate runs before any campaign tool", () => {
  it("places the gate ahead of preflight", () => {
    const gate = skill.indexOf("0. **Gate before any tool call.**");
    const preflight = skill.indexOf("1. **Preflight.**");
    expect(gate).toBeGreaterThan(-1);
    expect(gate).toBeLessThan(preflight);
  });

  it("forbids tool calls for unrelated requests and unanswered scope", () => {
    expect(skill).toMatch(/call no tool, including `list_connectors`/);
    expect(skill).toMatch(/is not confirmation: call no research, enrichment, drafting\s+or save tool/);
    expect(skill).toMatch(/Run it only after step 0 passes\./);
  });
});
