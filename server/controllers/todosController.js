const db = require("../database/db_index");
const { successResponse, errorResponse } = require("../utils/response");

function toTodo(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    completed: !!row.completed,
    user_id: row.user_id,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

class TodosController {
  // GET /api/todos?page=1&limit=10&status=completed|uncompleted
  getAll(request, response) {
    const userId = request.user.id;

    const page = Math.max(1, Number(request.query.page || 1));
    const limit = Math.min(100, Math.max(1, Number(request.query.limit || 10)));
    const offset = (page - 1) * limit;

    const status = String(request.query.status || "").toLowerCase();

    let where = "WHERE user_id = ?";
    const params = [userId];

    if (status === "completed") {
      where += " AND completed = 1";
    } else if (status === "uncompleted") {
      where += " AND completed = 0";
    } else if (status && status !== "all") {
      return errorResponse(response, 400, "Validation failed", {
        status: ["status must be one of: completed, uncompleted, all"]
      });
    }

    const total = db.prepare(`SELECT COUNT(*) as c FROM todos ${where}`).get(...params).c;

    const rows = db
      .prepare(`SELECT * FROM todos ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`)
      .all(...params, limit, offset);

    return successResponse(response, 200, {
      items: rows.map(toTodo),
      pagination: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit)
      }
    }, "Todos fetched successfully");
  }

  // GET /api/todos/:id
  getOne(request, response) {
    const userId = request.user.id;
    const id = Number(request.params.id);

    const row = db.prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?").get(id, userId);
    if (!row) {
      return errorResponse(response, 404, "Not Found", { id: ["Todo not found"] });
    }

    return successResponse(response, 200, toTodo(row), "Todo fetched successfully");
  }

  // POST /api/todos
  create(request, respond) {
    const userId = request.user.id;
    const { title, description, completed } = request.body || {};

    // validation
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return errorResponse(respond, 400, "Validation failed", { title: ["Title is required"] });
    }
    if (title.length > 255) {
      return errorResponse(respond, 400, "Validation failed", { title: ["Max 255 characters"] });
    }
    if (completed !== undefined && typeof completed !== "boolean") {
      return errorResponse(respond, 400, "Validation failed", { completed: ["Completed must be boolean"] });
    }

    const info = db.prepare(`INSERT INTO todos (title, description, completed, user_id)VALUES (?, ?, ?, ?)`).run(
      title.trim(), description ?? null, completed ? 1 : 0, userId
    );

    const row = db.prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?").get(info.lastInsertRowid, userId);
    return successResponse(respond, 201, toTodo(row), "Todo created successfully");
  }

  // PUT /api/todos/:id
  update(request, response) {
    const userId = request.user.id;
    const id = Number(request.params.id);

    const existing = db.prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?").get(id, userId);
    if (!existing) {
      return errorResponse(response, 404, "Not Found", { id: ["Todo not found"] });
    }

    const { title, description, completed } = request.body || {};

    // validation (если поле передали — проверяем)
    if (title !== undefined) {
      if (typeof title !== "string" || title.trim().length === 0) {
        return errorResponse(response, 400, "Validation failed", { title: ["Title is required"] });
      }
      if (title.length > 255) {
        return errorResponse(response, 400, "Validation failed", { title: ["Max 255 characters"] });
      }
    }
    if (completed !== undefined && typeof completed !== "boolean") {
      return errorResponse(response, 400, "Validation failed", { completed: ["Completed must be boolean"] });
    }

    const nextTitle = title !== undefined ? title.trim() : existing.title;
    const nextDescription = description !== undefined ? (description ?? null) : existing.description;
    const nextCompleted = completed !== undefined ? (completed ? 1 : 0) : existing.completed;

    db.prepare(`UPDATE todos SET title = ?, description = ?, completed = ?, updated_at = datetime('now') WHERE id = ? AND user_id = ?`
    ).run(nextTitle, nextDescription, nextCompleted, id, userId);

    const row = db.prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?").get(id, userId);


    return successResponse(response, 200, toTodo(row), "Todo updated successfully");
  }

  // DELETE /api/todos/:id
  remove(request, response) {
    const userId = request.user.id;
    const id = Number(request.params.id);

    const existing = db.prepare("SELECT id FROM todos WHERE id = ? AND user_id = ?").get(id, userId);
    if (!existing) {
      return errorResponse(response, 404, "Not Found", { id: ["Todo not found"] });
    }

    db.prepare("DELETE FROM todos WHERE id = ? AND user_id = ?").run(id, userId);
    return successResponse(response, 200, { id }, "Todo deleted successfully");
  }

  // PATCH /api/todos/:id/toggle
  toggle(req, res) {
    const userId = req.user.id;
    const id = Number(req.params.id);

    const existing = db.prepare("SELECT completed FROM todos WHERE id = ? AND user_id = ?").get(id, userId);
    if (!existing) {
      return errorResponse(res, 404, "Not Found", { id: ["Todo not found"] });
    }

    const nextCompleted = existing.completed ? 0 : 1;

    db.prepare(`UPDATE todos SET completed = ?, updated_at = datetime('now')WHERE id = ? AND user_id = ?`).run(nextCompleted, id, userId);

    const row = db.prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?").get(id, userId);
    return successResponse(res, 200, toTodo(row), "Todo toggled successfully");
  }

  // GET /api/todos/stats
  stats(req, res) {
    const userId = req.user.id;

    const total = db.prepare("SELECT COUNT(*) as c FROM todos WHERE user_id = ?").get(userId).c;
    const completed = db.prepare("SELECT COUNT(*) as c FROM todos WHERE user_id = ? AND completed = 1").get(userId).c;
    const pending = total - completed;

    return successResponse(res, 200, { total, completed, pending }, "Stats fetched successfully");
  }
}

module.exports = new TodosController();
