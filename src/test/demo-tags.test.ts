import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

type DemoTags = {
  parse: (value: string, knownTags?: Record<string, string>) => string[];
  unique: (values: unknown[]) => string[];
};

const sandbox: { CQDemoTags?: DemoTags } = {};
const source = readFileSync(resolve(process.cwd(), "public/demo-tags.js"), "utf8");
runInNewContext(source, sandbox);

const tags = sandbox.CQDemoTags;
if (!tags) throw new Error("Demo tags helper did not load");

describe("demo categories", () => {
  it("accepts more than the previous eight fixed categories", () => {
    const categories = Array.from({ length: 9 }, (_, index) => `Thể loại ${index + 1}`);
    expect(tags.parse(categories.join(", "))).toEqual(categories);
  });

  it("keeps existing categories and removes accent or case-only duplicates", () => {
    expect(tags.parse("Cổ đại, codai, Kỳ ảo", { codai: "CỔ ĐẠI" })).toEqual([
      "codai",
      "Kỳ ảo",
    ]);
    expect(tags.unique(["Kỳ ảo", "KỲ ẢO", "Tận thế"])).toEqual(["Kỳ ảo", "Tận thế"]);
  });
});