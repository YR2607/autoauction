import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import Database from "better-sqlite3";

/**
 * Regression test for the backup rotation bug: pre-migration backups
 * (autoauction-pre-migrate-*.db) must NOT participate in the timestamped
 * backup rotation — otherwise real backups get rotated out prematurely.
 */
describe("scripts/backup.mjs rotation", () => {
  let dir: string;
  let dbPath: string;
  let backupsDir: string;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "aa-backup-test-"));
    dbPath = path.join(dir, "autoauction.db");
    backupsDir = path.join(dir, "backups");
    const db = new Database(dbPath);
    db.exec("CREATE TABLE t (id INTEGER PRIMARY KEY)");
    db.close();
    fs.mkdirSync(backupsDir, { recursive: true });
  });

  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  function runBackup(keep: string) {
    execFileSync("node", ["scripts/backup.mjs", backupsDir], {
      env: { ...process.env, DATABASE_PATH: dbPath, BACKUP_KEEP: keep },
      cwd: path.resolve(__dirname, ".."),
      stdio: "pipe",
    });
  }

  it("keeps the real backup even when pre-migration files fill the rotation window", () => {
    // Simulate accumulated pre-migration backups (created by db:migrate).
    for (let i = 0; i < 5; i++) {
      const f = path.join(backupsDir, `autoauction-pre-migrate-2026-11-2${i}T10-00-00-000Z.db`);
      fs.copyFileSync(dbPath, f);
    }

    runBackup("2");

    const files = fs.readdirSync(backupsDir);
    const real = files.filter((f) => /^autoauction-\d{4}-/.test(f));
    const preMigrate = files.filter((f) => f.startsWith("autoauction-pre-migrate-"));

    // The freshly created timestamped backup must survive rotation…
    expect(real.length).toBe(1);
    // …and pre-migration files must be left alone (they are managed separately).
    expect(preMigrate.length).toBe(5);
  });

  it("rotates out older timestamped backups beyond BACKUP_KEEP", () => {
    runBackup("1");
    runBackup("1");
    const real = fs.readdirSync(backupsDir).filter((f) => /^autoauction-\d{4}-/.test(f));
    expect(real.length).toBeLessThanOrEqual(1);
  });
});
