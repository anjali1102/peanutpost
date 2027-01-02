import Database from 'better-sqlite3'

const db = new Database('eden.db')
db.pragma('foreign_keys=ON')


db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS missions (
        id TEXT PRIMARY KEY,
        code_number INTEGER NOT NULL,
        title TEXT NOT NULL,
        jp_subtitle TEXT NOT NULL DEFAULT '新規ミッション',
        description TEXT NOT NULL,
        operative TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'waku_waku',
        priority TEXT NOT NULL DEFAULT 'medium',
        liked INTEGER NOT NULL DEFAULT 0,
        attach_quote INTEGER NOT NULL DEFAULT 0,
        quote_text TEXT,
        pin_color TEXT NOT NULL DEFAULT 'pink',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`)
export default db