import assert from "node:assert/strict";
import test from "node:test";
import { createPortfolioSaver } from "../src/portfolioSave.js";

const okResponse = () =>
  new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

test("deduplicates simultaneous identical saves and allows a later repeated save", async () => {
  let calls = 0;
  let finishRequest;
  const saver = createPortfolioSaver({
    maxBytes: 1024,
    fetchImpl: () => {
      calls += 1;
      return new Promise((resolve) => {
        finishRequest = resolve;
      });
    },
  });
  const snapshot = { landingPageSettings: { name: "Mounika" } };

  const first = saver.save(snapshot, { force: true });
  const repeated = saver.save(snapshot, { force: true });
  await new Promise(setImmediate);
  assert.equal(calls, 1);
  finishRequest(okResponse());
  assert.deepEqual(await first, { ok: true });
  assert.deepEqual(await repeated, { ok: true });

  const laterSave = saver.save(snapshot, { force: true });
  await new Promise(setImmediate);
  assert.equal(calls, 2);
  finishRequest(okResponse());
  assert.deepEqual(await laterSave, { ok: true });
});

test("serializes different full-portfolio snapshots", async () => {
  let activeRequests = 0;
  let maxActiveRequests = 0;
  const saver = createPortfolioSaver({
    maxBytes: 1024,
    fetchImpl: async () => {
      activeRequests += 1;
      maxActiveRequests = Math.max(maxActiveRequests, activeRequests);
      await new Promise((resolve) => setTimeout(resolve, 10));
      activeRequests -= 1;
      return okResponse();
    },
  });

  const results = await Promise.all([
    saver.save({ landingPageSettings: { name: "Landing" } }, { force: true }),
    saver.save({ welcomeMessageSettings: { heading: "Welcome" } }, { force: true }),
  ]);
  assert.deepEqual(results.map((result) => result.ok), [true, true]);
  assert.equal(maxActiveRequests, 1);
});

test("skips unchanged autosaves and returns a useful payload-size error", async () => {
  let calls = 0;
  const saver = createPortfolioSaver({
    maxBytes: 24,
    fetchImpl: async () => {
      calls += 1;
      return okResponse();
    },
  });
  const snapshot = { ok: true };
  saver.markSaved(snapshot);

  assert.deepEqual(await saver.save(snapshot), { ok: true, unchanged: true });
  const oversized = await saver.save({ content: "x".repeat(40) }, { force: true });
  assert.equal(oversized.ok, false);
  assert.match(oversized.error, /safe limit/i);
  assert.equal(calls, 0);
});

test("surfaces API errors and handles the server's 8 MB rejection", async () => {
  const databaseSaver = createPortfolioSaver({
    maxBytes: 1024,
    fetchImpl: async () =>
      new Response(JSON.stringify({ error: "Database unavailable. Please try again." }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      }),
  });
  assert.deepEqual(
    await databaseSaver.save({ data: true }, { force: true }),
    { ok: false, error: "Database unavailable. Please try again." },
  );

  const oversizedSaver = createPortfolioSaver({
    maxBytes: 1024,
    fetchImpl: async () =>
      new Response("<!doctype html><title>Payload Too Large</title>", {
        status: 413,
        headers: { "Content-Type": "text/html" },
      }),
  });
  assert.match(
    (await oversizedSaver.save({ data: true }, { force: true })).error,
    /8 MB API limit/,
  );
});
