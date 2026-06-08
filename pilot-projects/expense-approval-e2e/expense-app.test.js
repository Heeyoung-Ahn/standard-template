import assert from "node:assert/strict";
import test from "node:test";

import { createExpenseServer, createExpenseStore } from "./expense-app.js";

test("expense approval HTTP flow covers health, create, approve, confirm, and CSV export", async () => {
  const store = createExpenseStore();
  const server = createExpenseServer({ store });
  await listen(server);
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    const health = await requestJson(origin, "/health");
    assert.equal(health.status, 200);
    assert.equal(health.body.ok, true);

    const created = await requestJson(origin, "/expenses", {
      method: "POST",
      actor: { id: "requester-1", role: "requester" },
      body: { title: "Team lunch", amount: 42.5, reason: "Project kickoff" }
    });
    assert.equal(created.status, 201);
    assert.equal(created.body.status, "submitted");

    const selfApproval = await requestJson(origin, `/expenses/${created.body.id}/approve`, {
      method: "POST",
      actor: { id: "requester-1", role: "manager" }
    });
    assert.equal(selfApproval.status, 403);

    const approved = await requestJson(origin, `/expenses/${created.body.id}/approve`, {
      method: "POST",
      actor: { id: "manager-1", role: "manager" }
    });
    assert.equal(approved.status, 200);
    assert.equal(approved.body.status, "approved");

    const confirmed = await requestJson(origin, `/expenses/${created.body.id}/finance-confirm`, {
      method: "POST",
      actor: { id: "finance-1", role: "finance" }
    });
    assert.equal(confirmed.status, 200);
    assert.equal(confirmed.body.status, "finance_confirmed");

    const csv = await fetch(`${origin}/exports/finance.csv`);
    assert.equal(csv.status, 200);
    const text = await csv.text();
    assert.match(text, /id,title,amount,requester_id,status/);
    assert.match(text, /Team lunch,42.5,requester-1,finance_confirmed/);
    assert.deepEqual(store.auditLog.map((entry) => entry.action), [
      "submitted",
      "approved",
      "finance_confirmed"
    ]);
  } finally {
    await close(server);
  }
});

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });
}

function close(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}

async function requestJson(origin, pathname, options = {}) {
  const headers = { "content-type": "application/json" };
  if (options.actor) {
    headers["x-user-id"] = options.actor.id;
    headers["x-user-role"] = options.actor.role;
  }
  const response = await fetch(`${origin}${pathname}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  return {
    status: response.status,
    body: await response.json()
  };
}
