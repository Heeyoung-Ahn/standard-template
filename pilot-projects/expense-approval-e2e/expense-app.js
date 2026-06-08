import http from "node:http";

export function createExpenseStore() {
  return {
    nextId: 1,
    expenses: new Map(),
    auditLog: []
  };
}

export function createExpenseServer({ store = createExpenseStore() } = {}) {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      if (req.method === "GET" && url.pathname === "/health") {
        return sendJson(res, 200, { ok: true });
      }
      if (req.method === "POST" && url.pathname === "/expenses") {
        return createExpense(req, res, store);
      }
      const approveMatch = url.pathname.match(/^\/expenses\/(\d+)\/approve$/);
      if (req.method === "POST" && approveMatch) {
        return transitionExpense(req, res, store, Number(approveMatch[1]), "approved");
      }
      const confirmMatch = url.pathname.match(/^\/expenses\/(\d+)\/finance-confirm$/);
      if (req.method === "POST" && confirmMatch) {
        return transitionExpense(req, res, store, Number(confirmMatch[1]), "finance_confirmed");
      }
      if (req.method === "GET" && url.pathname === "/exports/finance.csv") {
        return exportFinanceCsv(res, store);
      }
      return sendJson(res, 404, { error: "not_found" });
    } catch (error) {
      return sendJson(res, 500, { error: "internal_error", message: error.message });
    }
  });
}

async function createExpense(req, res, store) {
  const actor = readActor(req);
  if (actor.role !== "requester") {
    return sendJson(res, 403, { error: "requester_required" });
  }
  const body = await readJson(req);
  if (!body.title || !Number.isFinite(body.amount) || body.amount <= 0 || !body.reason) {
    return sendJson(res, 400, { error: "invalid_expense" });
  }
  const expense = {
    id: store.nextId++,
    title: body.title,
    amount: body.amount,
    reason: body.reason,
    requesterId: actor.id,
    status: "submitted"
  };
  store.expenses.set(expense.id, expense);
  recordAudit(store, expense.id, actor, "submitted");
  return sendJson(res, 201, expense);
}

function transitionExpense(req, res, store, id, targetStatus) {
  const actor = readActor(req);
  const expense = store.expenses.get(id);
  if (!expense) {
    return sendJson(res, 404, { error: "expense_not_found" });
  }
  if (targetStatus === "approved") {
    if (actor.role !== "manager") return sendJson(res, 403, { error: "manager_required" });
    if (actor.id === expense.requesterId) return sendJson(res, 403, { error: "self_approval_forbidden" });
    if (expense.status !== "submitted") return sendJson(res, 409, { error: "invalid_state_transition" });
  }
  if (targetStatus === "finance_confirmed") {
    if (actor.role !== "finance") return sendJson(res, 403, { error: "finance_required" });
    if (expense.status !== "approved") return sendJson(res, 409, { error: "invalid_state_transition" });
  }
  expense.status = targetStatus;
  recordAudit(store, expense.id, actor, targetStatus);
  return sendJson(res, 200, expense);
}

function exportFinanceCsv(res, store) {
  const rows = [["id", "title", "amount", "requester_id", "status"]];
  for (const expense of store.expenses.values()) {
    if (expense.status === "finance_confirmed") {
      rows.push([expense.id, expense.title, expense.amount, expense.requesterId, expense.status]);
    }
  }
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n") + "\n";
  res.writeHead(200, { "content-type": "text/csv; charset=utf-8" });
  res.end(csv);
}

function readActor(req) {
  return {
    id: String(req.headers["x-user-id"] ?? "anonymous"),
    role: String(req.headers["x-user-role"] ?? "anonymous")
  };
}

function recordAudit(store, expenseId, actor, action) {
  store.auditLog.push({
    expenseId,
    actorId: actor.id,
    actorRole: actor.role,
    action,
    at: new Date().toISOString()
  });
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, value) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
