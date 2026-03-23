import Database from "better-sqlite3";
import { CREATE_COLOUR_TABLE, SEED_COLOURS, CREATE_CAR_TABLE } from "./schema.js";

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(process.env.DB_PATH || "data.db");
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    db.exec(CREATE_COLOUR_TABLE);
    db.exec(SEED_COLOURS);
    db.exec(CREATE_CAR_TABLE);
  }
  return db;
}

export function closeDb(): void {
  if (db) {
    db.close();
    db = null;
  }
}
