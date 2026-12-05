import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

type DemoOrderReason = {
  normalize: (value: unknown) => string | null;
};

const sandbox: { CQDemoOrderReason?: DemoOrderReason } = {};
const source = readFileSync(resolve(process.cwd(), "public/demo-order-reason.js"), "utf8");
runInNewContext(source, sandbox);

const reason = sandbox.CQDemoOrderReason;
if (!reason) throw new Error("Demo order reason helper did not load");

describe("demo price explanation", () => {
  it("allows the customer to leave the optional reason blank", () => {
    expect(reason.normalize("   ")).toBeNull();
  });

  it("preserves a written reason without surrounding whitespace", () => {
    expect(reason.normalize("  Vì phù hợp với phạm vi chỉnh sửa.  ")).toBe(
      "Vì phù hợp với phạm vi chỉnh sửa.",
    );
  });
});