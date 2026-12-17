import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const carpetaData = join(import.meta.dirname, "data");
mkdirSync(carpetaData, { recursive: true });

const rutaDb = join(carpetaData, "datos.db");
const db = new DatabaseSync(rutaDb);

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'user',
    state INTEGER NOT NULL DEFAULT 1 CHECK (state IN (0, 1)),
    createdAt TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
  ) STRICT;
`);

export default db;
