import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const schema = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");

// Tests default to isolated memory. The server will supply a persistent path.
export function initializeDatabase(filename = ":memory:") {
  const db = new DatabaseSync(filename);
  try {
    db.exec(schema);
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}
