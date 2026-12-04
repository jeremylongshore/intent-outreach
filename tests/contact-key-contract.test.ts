import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { contactKeyOf } from "../pipeline_core/pipeline.js";

const read = (p: string) => readFileSync(resolve(import.meta.dirname, "..", p), "utf8");

// io-k3l.22: a research-only run presented the fallback key "Riley Example@example.test" as an address.
describe("internal contact keys are not deliverable addresses", () => {
  it("keeps the storage key format unchanged", () => {
    expect(contactKeyOf({ name: "Riley Example", leadDomain: "example.test", source: "apollo" } as never))
      .toBe("Riley Example@example.test");
    expect(contactKeyOf({ name: "Riley", leadDomain: "example.test", email: "riley@example.test", source: "hunter" } as never))
      .toBe("riley@example.test");
  });

  it.each([
    ["skills/intent-outreach/SKILL.md", /report its email as unknown and never present\s+or propose the key as a recipient address/],
    ["skills/intent-outreach/references/runtime-contract.md", /internal key only: it is never a deliverable address/],
    ["agents/outreach-drafter.md", /internal key, never a recipient address/],
  ])("%s states the rule", (file, rule) => {
    expect(read(file)).toMatch(rule);
  });
});
