// Generated from tests/e2e/specs/inner-page-titles-72px.json (spec 03667f50ad30f0cd). Edit the spec, not this file.
import { test } from "@e2e-dev/web";
import type { Agent, Locator, Screen } from "e2e";
import { expect } from "e2e";

/** Steps this flow's recording found already done; strict replay skips them, as they have nothing to replay. */
const skippedSteps: readonly number[] = JSON.parse(process.env.CAFFEINE_E2E_SKIP_STEPS ?? "[]");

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

test("inner-page-titles-72px", async ({ app, agent, screen }) => {
  const flow = flowChecks();
  await app.open("/");

  if (!skippedSteps.includes(0)) await agent.act("Open the Use Cases page\nDo not do the next step yet: Open the How It Works page", { maxModelCalls: 20 });
  await flow.check(0, async () => { await expect(await shownText(screen, "USE CASES", true)).toBeVisible({ timeout: 15000 }); }, async () => (await shownText(screen, "USE CASES", true)).isVisible());
  await flow.advise(agent, "The Use Cases page title renders at 72px on desktop and is smaller on mobile without overflowing");

  if (!skippedSteps.includes(1)) await agent.act("Open the How It Works page\nDo not do the next step yet: Open the Why Robi-X page", { maxModelCalls: 20 });
  await flow.check(2, async () => { await expect(await shownText(screen, "HOW IT WORKS", true)).toBeVisible(); }, async () => (await shownText(screen, "HOW IT WORKS", true)).isVisible());
  await flow.advise(agent, "The How It Works page title renders at 72px on desktop and is smaller on mobile without overflowing");

  if (!skippedSteps.includes(2)) await agent.act("Open the Why Robi-X page\nDo not do the next step yet: Open the Platform page", { maxModelCalls: 20 });
  await flow.check(4, async () => { await expect(await shownText(screen, "AI CAN SUMMARISE A CONVERSATION. ROBI-X IS PART OF IT.")).toBeVisible(); }, async () => (await shownText(screen, "AI CAN SUMMARISE A CONVERSATION. ROBI-X IS PART OF IT.")).isVisible());
  await flow.advise(agent, "The Why Robi-X page title renders at 72px on desktop and is smaller on mobile without overflowing");

  if (!skippedSteps.includes(3)) await agent.act("Open the Platform page\nDo not do the next step yet: Open the Privacy page", { maxModelCalls: 20 });
  await flow.check(6, async () => { await expect(await shownText(screen, "BUILT ON THE TMU")).toBeVisible(); }, async () => (await shownText(screen, "BUILT ON THE TMU")).isVisible());
  await flow.advise(agent, "The Platform page title renders at 72px on desktop and is smaller on mobile without overflowing");

  if (!skippedSteps.includes(4)) await agent.act("Open the Privacy page\nDo not do the next step yet: Open the Get Started page", { maxModelCalls: 20 });
  await flow.check(8, async () => { await expect(await shownText(screen, "AI ASSISTS. PEOPLE DECIDE.")).toBeVisible(); }, async () => (await shownText(screen, "AI ASSISTS. PEOPLE DECIDE.")).isVisible());
  await flow.advise(agent, "The Privacy page title renders at 72px on desktop and is smaller on mobile without overflowing");

  if (!skippedSteps.includes(5)) await agent.act("Open the Get Started page", { maxModelCalls: 20 });
  await flow.check(10, async () => { await expect(await shownText(screen, "START YOUR FIRST CONVERSATION WITH ROBI-X")).toBeVisible(); }, async () => (await shownText(screen, "START YOUR FIRST CONVERSATION WITH ROBI-X")).isVisible());
  await flow.advise(agent, "The Get Started page title renders at 72px on desktop and is smaller on mobile without overflowing");
});
