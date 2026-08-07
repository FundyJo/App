use rusqlite::Connection;
use std::sync::Mutex;
use tauri::{AppHandle, Manager};

pub struct DatabaseState {
    pub connection: Mutex<Connection>,
}

pub fn initialize(app: &AppHandle) -> Result<DatabaseState, Box<dyn std::error::Error>> {
    let app_data_dir = app.path().app_data_dir()?;
    std::fs::create_dir_all(&app_data_dir)?;
    let database_path = app_data_dir.join("smartshop.sqlite3");
    let connection = Connection::open(database_path)?;

    run_migrations(&connection)?;

    Ok(DatabaseState {
        connection: Mutex::new(connection),
    })
}

fn run_migrations(connection: &Connection) -> rusqlite::Result<()> {
    connection.execute_batch(
        "
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;

        CREATE TABLE IF NOT EXISTS schema_migrations (
          version INTEGER PRIMARY KEY NOT NULL,
          applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        ",
    )?;

    migrate_once(connection, 1, MIGRATION_001)
}

fn migrate_once(connection: &Connection, version: i64, sql: &str) -> rusqlite::Result<()> {
    let already_applied: bool = connection.query_row(
        "SELECT EXISTS(SELECT 1 FROM schema_migrations WHERE version = ?1)",
        [version],
        |row| row.get(0),
    )?;

    if already_applied {
        return Ok(());
    }

    let transaction = connection.unchecked_transaction()?;
    transaction.execute_batch(sql)?;
    transaction.execute(
        "INSERT INTO schema_migrations (version) VALUES (?1)",
        [version],
    )?;
    transaction.commit()
}

const MIGRATION_001: &str = "
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  brand TEXT,
  category TEXT,
  image_url TEXT,
  quantity_label TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stores (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  logo TEXT,
  color TEXT,
  address TEXT,
  distance_km REAL,
  open_until TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shopping_lists (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shopping_list_items (
  id TEXT PRIMARY KEY NOT NULL,
  list_id TEXT NOT NULL,
  product_id TEXT,
  label TEXT NOT NULL,
  quantity_label TEXT NOT NULL,
  checked INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (list_id) REFERENCES shopping_lists(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_shopping_list_items_list_id ON shopping_list_items(list_id);

CREATE TABLE IF NOT EXISTS favorites (
  id TEXT PRIMARY KEY NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(target_type, target_id)
);

CREATE TABLE IF NOT EXISTS offers_cache (
  id TEXT PRIMARY KEY NOT NULL,
  query_key TEXT NOT NULL,
  payload TEXT NOT NULL,
  expires_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_offers_cache_query_key ON offers_cache(query_key);

CREATE TABLE IF NOT EXISTS price_history (
  id TEXT PRIMARY KEY NOT NULL,
  product_id TEXT NOT NULL,
  store_id TEXT,
  price REAL NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  observed_at TEXT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_price_history_product_id ON price_history(product_id);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS favorite_stores (
  store_id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS offline_cache (
  cache_key TEXT PRIMARY KEY NOT NULL,
  payload TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
";

#[cfg(test)]
mod tests {
    use super::*;
    use rusqlite::params;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn test_database_path() -> std::path::PathBuf {
        let suffix = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|duration| duration.as_nanos())
            .unwrap_or_default();
        std::env::temp_dir().join(format!("smartshop-test-{suffix}.sqlite3"))
    }

    #[test]
    fn shopping_list_items_persist_across_reopen() -> rusqlite::Result<()> {
        let database_path = test_database_path();

        {
            let connection = Connection::open(&database_path)?;
            run_migrations(&connection)?;
            connection.execute(
                "INSERT INTO shopping_lists (id, name) VALUES (?1, ?2)",
                params!["test-list", "Testliste"],
            )?;
            connection.execute(
                "INSERT INTO shopping_list_items (id, list_id, label, quantity_label, checked, sort_order)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
                params!["test-item", "test-list", "Milch", "1 L", 0, 0],
            )?;
            connection.execute(
                "UPDATE shopping_list_items SET checked = ?2 WHERE id = ?1",
                params!["test-item", 1],
            )?;
        }

        {
            let connection = Connection::open(&database_path)?;
            run_migrations(&connection)?;
            let checked: i64 = connection.query_row(
                "SELECT checked FROM shopping_list_items WHERE id = ?1",
                ["test-item"],
                |row| row.get(0),
            )?;
            assert_eq!(checked, 1);
            connection.execute(
                "DELETE FROM shopping_list_items WHERE id = ?1",
                ["test-item"],
            )?;
        }

        {
            let connection = Connection::open(&database_path)?;
            run_migrations(&connection)?;
            let item_count: i64 = connection.query_row(
                "SELECT COUNT(*) FROM shopping_list_items WHERE list_id = ?1",
                ["test-list"],
                |row| row.get(0),
            )?;
            let list_count: i64 = connection.query_row(
                "SELECT COUNT(*) FROM shopping_lists WHERE id = ?1",
                ["test-list"],
                |row| row.get(0),
            )?;
            assert_eq!(item_count, 0);
            assert_eq!(list_count, 1);
        }

        let _ = std::fs::remove_file(database_path);
        Ok(())
    }
}
