import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { initializeDatabase } from "../db/database.mjs";

test("initializes both tables and enables foreign keys", () => {
  const db = initializeDatabase();
  try {
    const names = db
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
      .all()
      .map((row) => row.name);
    assert.deepEqual(names, ["order_items", "orders"]);
    assert.equal(db.prepare("PRAGMA foreign_keys").get().foreign_keys, 1);
  } finally {
    db.close();
  }
});

test("default databases are independent", () => {
  const first = initializeDatabase();
  const second = initializeDatabase();
  try {
    first.exec("INSERT INTO orders (reference, total_cents) VALUES ('NSN-TEST', 5600)");
    assert.equal(second.prepare("SELECT COUNT(*) AS count FROM orders").get().count, 0);
  } finally {
    first.close();
    second.close();
  }
});

test("file-backed database preserves orders when reopened", () => {
  const folder = mkdtempSync(join(tmpdir(), "nsn-sqlite-"));
  const filename = join(folder, "orders.db");
  try {
    const first = initializeDatabase(filename);
    try {
      first.exec("INSERT INTO orders (reference, total_cents) VALUES ('NSN-TEST', 5600)");
    } finally {
      first.close();
    }
    const second = initializeDatabase(filename);
    try {
      assert.equal(
        second.prepare("SELECT total_cents FROM orders WHERE reference = ?").get("NSN-TEST").total_cents,
        5600,
      );
    } finally {
      second.close();
    }
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
