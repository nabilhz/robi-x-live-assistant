// Generated from tests/e2e/specs/home-hero-and-nav.json (spec dbf7a5bcb3da18a9). Edit the spec, not this file.
import { test } from "@e2e-dev/web";
import type { Agent, Locator, Screen } from "e2e";
import { expect } from "e2e";

const recording = process.env.CAFFEINE_E2E_MODE === "record" || process.env.CAFFEINE_E2E_MODE === "heal";

/** Whether `holds` turns true within the assertion timeout. */
async function eventually(holds: () => Promise<boolean>): Promise<boolean> {
  const deadline = Date.now() + 5000;
  for (;;) {
    if (await holds()) return true;
    if (Date.now() >= deadline) return false;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
}

function flowChecks() {
  let failed = 0;
  return {
    /** Spec check `index`: a failure fails a strict replay at once and is kept otherwise. */
    async check(index: number, verify: () => Promise<void>, holds: () => Promise<boolean>): Promise<void> {
      if (!recording) return verify();
      if (failed === 0) {
        try {
          return await verify();
        } catch (error) {
          if ((error as { code?: unknown }).code !== "ASSERTION_FAILED") throw error;
        }
      } else if (await eventually(holds)) {
        return;
      }
      failed += 1;
      expect.soft(false, `check ${String(index)}`).toBe(true);
    },
    /** A prose judgment recorded in the report as evidence; it never fails the test and runs only while recording with no failed check. */
    async advise(agent: Agent, assertion: string): Promise<void> {
      if (!recording || failed > 0) return;
      try {
        await agent.assert(assertion);
      } catch {
        return;
      }
    },
  };
}

/** `text` as a case-insensitive pattern in which each run of spaces also matches none. */
function spacedText(text: string): RegExp {
  const words = text.trim().split(/\s+/).map((word) => word.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&"));
  return new RegExp(words.join("\\s*"), "i");
}

/** Words the screen shows: visible text, the placeholder of an input that shows it, or a field that holds it right after the step that typed it. */
async function shownText(screen: Screen, text: string, typed = false, pattern?: RegExp): Promise<Locator> {
  const asText = screen.getByText(pattern ?? spacedText(text), { visible: true }).first();
  const field = pattern === undefined ? { exact: false, visible: true } : { exact: true, visible: true };
  const asPlaceholder = screen.getByPlaceholder(text, field).first();
  const asValue = screen.getByDisplayValue(text, field).first();
  for (let waited = 0; waited < 5000; waited += 250) {
    if (await asText.isVisible()) return asText;
    if (await asPlaceholder.isVisible()) return asPlaceholder;
    if (typed && (await asValue.isVisible())) return asValue;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return asText;
}

test("home-hero-and-nav", async ({ app, agent, screen }) => {
  const flow = flowChecks();
  await app.open("/");
  await flow.check(0, async () => { await expect(await shownText(screen, "BE IN THE MOMENT.")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "BE IN THE MOMENT.")).isVisible());
  await flow.check(1, async () => { await expect(await shownText(screen, "ROBI-X REMEMBERS IT.")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "ROBI-X REMEMBERS IT.")).isVisible());
  await flow.check(2, async () => { await expect(await shownText(screen, "Use Cases")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "Use Cases")).isVisible());
  await flow.check(3, async () => { await expect(await shownText(screen, "How It Works")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "How It Works")).isVisible());
  await flow.check(4, async () => { await expect(await shownText(screen, "Why Robi-X")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "Why Robi-X")).isVisible());
  await flow.check(5, async () => { await expect(await shownText(screen, "Platform")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "Platform")).isVisible());
  await flow.check(6, async () => { await expect(await shownText(screen, "Privacy")).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "Privacy")).isVisible());
  await flow.check(7, async () => { await expect(screen.getByRole("image", "Two people of different backgrounds smiling face to face at a café table, a phone between them showing live captions in two languages with a small Robi-X label", { exact: false })).toHaveCount(1, { timeout: 15000 }); }, async () => (await screen.getByRole("image", "Two people of different backgrounds smiling face to face at a café table, a phone between them showing live captions in two languages with a small Robi-X label", { exact: false }).count()) === 1);
  await flow.advise(agent, "The hero headline renders on 3 lines on desktop and the hero photograph is fully visible beside it");
});
