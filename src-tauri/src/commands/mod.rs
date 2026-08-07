use crate::{
    database::DatabaseState,
    models::{
        AppStatus, FavoriteInput, FavoriteRecord, OfferCacheInput, OfferCacheRecord,
        PriceHistoryInput, PriceHistoryRecord, ProductInput, ProductRecord, SettingInput,
        SettingRecord, ShoppingListInput, ShoppingListItemInput, ShoppingListItemRecord,
        ShoppingListRecord, StoreInput, StoreRecord,
    },
    services::market_data::MARKETGURU_SOURCE_NAME,
};
use rusqlite::{params, OptionalExtension};
use tauri::State;

fn database_error(error: impl std::fmt::Display) -> String {
    format!("Database error: {error}")
}

fn lock_connection<'a>(
    database: &'a State<'_, DatabaseState>,
) -> Result<std::sync::MutexGuard<'a, rusqlite::Connection>, String> {
    database
        .connection
        .lock()
        .map_err(|error| database_error(error))
}

#[tauri::command]
pub fn app_status() -> AppStatus {
    AppStatus {
        app_name: "SmartShop".to_string(),
        database_ready: true,
        market_data_source: MARKETGURU_SOURCE_NAME.to_string(),
        offline_cache_ready: true,
    }
}

#[tauri::command]
pub fn list_shopping_lists(
    database: State<'_, DatabaseState>,
) -> Result<Vec<ShoppingListRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare(
            "SELECT id, name, created_at, updated_at FROM shopping_lists ORDER BY updated_at DESC",
        )
        .map_err(database_error)?;
    let rows = statement
        .query_map([], |row| {
            Ok(ShoppingListRecord {
                id: row.get(0)?,
                name: row.get(1)?,
                created_at: row.get(2)?,
                updated_at: row.get(3)?,
            })
        })
        .map_err(database_error)?;

    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn create_shopping_list(
    database: State<'_, DatabaseState>,
    list: ShoppingListInput,
) -> Result<ShoppingListRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO shopping_lists (id, name) VALUES (?1, ?2)",
            params![list.id, list.name],
        )
        .map_err(database_error)?;
    get_shopping_list_by_id(&connection, &list.id)
}

#[tauri::command]
pub fn update_shopping_list(
    database: State<'_, DatabaseState>,
    list: ShoppingListInput,
) -> Result<ShoppingListRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "UPDATE shopping_lists SET name = ?2, updated_at = CURRENT_TIMESTAMP WHERE id = ?1",
            params![list.id, list.name],
        )
        .map_err(database_error)?;
    get_shopping_list_by_id(&connection, &list.id)
}

#[tauri::command]
pub fn delete_shopping_list(database: State<'_, DatabaseState>, id: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM shopping_lists WHERE id = ?1", [id])
        .map_err(database_error)?;
    Ok(())
}

#[tauri::command]
pub fn list_shopping_list_items(
    database: State<'_, DatabaseState>,
    list_id: String,
) -> Result<Vec<ShoppingListItemRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare(
            "SELECT id, list_id, product_id, label, quantity_label, checked, sort_order, created_at, updated_at
             FROM shopping_list_items
             WHERE list_id = ?1
             ORDER BY sort_order ASC, created_at ASC",
        )
        .map_err(database_error)?;
    let rows = statement
        .query_map([list_id], |row| {
            Ok(ShoppingListItemRecord {
                id: row.get(0)?,
                list_id: row.get(1)?,
                product_id: row.get(2)?,
                label: row.get(3)?,
                quantity_label: row.get(4)?,
                checked: row.get::<_, i64>(5)? != 0,
                sort_order: row.get(6)?,
                created_at: row.get(7)?,
                updated_at: row.get(8)?,
            })
        })
        .map_err(database_error)?;

    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn add_shopping_list_item(
    database: State<'_, DatabaseState>,
    item: ShoppingListItemInput,
) -> Result<ShoppingListItemRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO shopping_list_items (id, list_id, product_id, label, quantity_label, checked, sort_order)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
            params![
                item.id,
                item.list_id,
                item.product_id,
                item.label,
                item.quantity_label,
                i64::from(item.checked),
                item.sort_order
            ],
        )
        .map_err(database_error)?;
    touch_shopping_list(&connection, &item.list_id)?;
    get_shopping_list_item_by_id(&connection, &item.id)
}

#[tauri::command]
pub fn update_shopping_list_item(
    database: State<'_, DatabaseState>,
    item: ShoppingListItemInput,
) -> Result<ShoppingListItemRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "UPDATE shopping_list_items
             SET product_id = ?3, label = ?4, quantity_label = ?5, checked = ?6, sort_order = ?7, updated_at = CURRENT_TIMESTAMP
             WHERE id = ?1 AND list_id = ?2",
            params![
                item.id,
                item.list_id,
                item.product_id,
                item.label,
                item.quantity_label,
                i64::from(item.checked),
                item.sort_order
            ],
        )
        .map_err(database_error)?;
    touch_shopping_list(&connection, &item.list_id)?;
    get_shopping_list_item_by_id(&connection, &item.id)
}

#[tauri::command]
pub fn set_shopping_list_item_checked(
    database: State<'_, DatabaseState>,
    id: String,
    checked: bool,
) -> Result<ShoppingListItemRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "UPDATE shopping_list_items SET checked = ?2, updated_at = CURRENT_TIMESTAMP WHERE id = ?1",
            params![id, i64::from(checked)],
        )
        .map_err(database_error)?;
    let item = get_shopping_list_item_by_id(&connection, &id)?;
    touch_shopping_list(&connection, &item.list_id)?;
    Ok(item)
}

#[tauri::command]
pub fn delete_shopping_list_item(
    database: State<'_, DatabaseState>,
    id: String,
) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    let list_id = connection
        .query_row(
            "SELECT list_id FROM shopping_list_items WHERE id = ?1",
            params![id.as_str()],
            |row| row.get::<_, String>(0),
        )
        .optional()
        .map_err(database_error)?;
    connection
        .execute("DELETE FROM shopping_list_items WHERE id = ?1", [id])
        .map_err(database_error)?;
    if let Some(list_id) = list_id {
        touch_shopping_list(&connection, &list_id)?;
    }
    Ok(())
}

#[tauri::command]
pub fn upsert_product(
    database: State<'_, DatabaseState>,
    product: ProductInput,
) -> Result<ProductRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO products (id, name, description, brand, category, image_url, quantity_label)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
             ON CONFLICT(id) DO UPDATE SET
               name = excluded.name,
               description = excluded.description,
               brand = excluded.brand,
               category = excluded.category,
               image_url = excluded.image_url,
               quantity_label = excluded.quantity_label,
               updated_at = CURRENT_TIMESTAMP",
            params![
                product.id,
                product.name,
                product.description,
                product.brand,
                product.category,
                product.image_url,
                product.quantity_label
            ],
        )
        .map_err(database_error)?;
    get_product_by_id(&connection, &product.id)
}

#[tauri::command]
pub fn list_products(database: State<'_, DatabaseState>) -> Result<Vec<ProductRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare(
            "SELECT id, name, description, brand, category, image_url, quantity_label, updated_at
             FROM products ORDER BY name ASC",
        )
        .map_err(database_error)?;
    let rows = statement
        .query_map([], map_product)
        .map_err(database_error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn delete_product(database: State<'_, DatabaseState>, id: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM products WHERE id = ?1", [id])
        .map_err(database_error)?;
    Ok(())
}

#[tauri::command]
pub fn upsert_store(
    database: State<'_, DatabaseState>,
    store: StoreInput,
) -> Result<StoreRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO stores (id, name, logo, color, address, distance_km, open_until)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
             ON CONFLICT(id) DO UPDATE SET
               name = excluded.name,
               logo = excluded.logo,
               color = excluded.color,
               address = excluded.address,
               distance_km = excluded.distance_km,
               open_until = excluded.open_until,
               updated_at = CURRENT_TIMESTAMP",
            params![
                store.id,
                store.name,
                store.logo,
                store.color,
                store.address,
                store.distance_km,
                store.open_until
            ],
        )
        .map_err(database_error)?;
    get_store_by_id(&connection, &store.id)
}

#[tauri::command]
pub fn list_stores(database: State<'_, DatabaseState>) -> Result<Vec<StoreRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare("SELECT id, name, logo, color, address, distance_km, open_until, updated_at FROM stores ORDER BY name ASC")
        .map_err(database_error)?;
    let rows = statement.query_map([], map_store).map_err(database_error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn delete_store(database: State<'_, DatabaseState>, id: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM stores WHERE id = ?1", [id])
        .map_err(database_error)?;
    Ok(())
}

#[tauri::command]
pub fn add_favorite(
    database: State<'_, DatabaseState>,
    favorite: FavoriteInput,
) -> Result<FavoriteRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT OR IGNORE INTO favorites (id, target_type, target_id) VALUES (?1, ?2, ?3)",
            params![favorite.id, favorite.target_type, favorite.target_id],
        )
        .map_err(database_error)?;
    get_favorite_by_target(&connection, &favorite.target_type, &favorite.target_id)
}

#[tauri::command]
pub fn list_favorites(database: State<'_, DatabaseState>) -> Result<Vec<FavoriteRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare(
            "SELECT id, target_type, target_id, created_at FROM favorites ORDER BY created_at DESC",
        )
        .map_err(database_error)?;
    let rows = statement
        .query_map([], |row| {
            Ok(FavoriteRecord {
                id: row.get(0)?,
                target_type: row.get(1)?,
                target_id: row.get(2)?,
                created_at: row.get(3)?,
            })
        })
        .map_err(database_error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn delete_favorite(database: State<'_, DatabaseState>, id: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM favorites WHERE id = ?1", [id])
        .map_err(database_error)?;
    Ok(())
}

#[tauri::command]
pub fn upsert_offer_cache(
    database: State<'_, DatabaseState>,
    offer: OfferCacheInput,
) -> Result<OfferCacheRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO offers_cache (id, query_key, payload, expires_at)
             VALUES (?1, ?2, ?3, ?4)
             ON CONFLICT(id) DO UPDATE SET
               query_key = excluded.query_key,
               payload = excluded.payload,
               expires_at = excluded.expires_at,
               updated_at = CURRENT_TIMESTAMP",
            params![offer.id, offer.query_key, offer.payload, offer.expires_at],
        )
        .map_err(database_error)?;
    get_offer_cache_by_id(&connection, &offer.id)
}

#[tauri::command]
pub fn list_offer_cache(
    database: State<'_, DatabaseState>,
) -> Result<Vec<OfferCacheRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare("SELECT id, query_key, payload, expires_at, updated_at FROM offers_cache ORDER BY updated_at DESC")
        .map_err(database_error)?;
    let rows = statement
        .query_map([], |row| {
            Ok(OfferCacheRecord {
                id: row.get(0)?,
                query_key: row.get(1)?,
                payload: row.get(2)?,
                expires_at: row.get(3)?,
                updated_at: row.get(4)?,
            })
        })
        .map_err(database_error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn delete_offer_cache(database: State<'_, DatabaseState>, id: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM offers_cache WHERE id = ?1", [id])
        .map_err(database_error)?;
    Ok(())
}

#[tauri::command]
pub fn add_price_history(
    database: State<'_, DatabaseState>,
    point: PriceHistoryInput,
) -> Result<PriceHistoryRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO price_history (id, product_id, store_id, price, currency, observed_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![
                point.id,
                point.product_id,
                point.store_id,
                point.price,
                point.currency,
                point.observed_at
            ],
        )
        .map_err(database_error)?;
    get_price_history_by_id(&connection, &point.id)
}

#[tauri::command]
pub fn list_price_history(
    database: State<'_, DatabaseState>,
    product_id: String,
) -> Result<Vec<PriceHistoryRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare(
            "SELECT id, product_id, store_id, price, currency, observed_at
             FROM price_history WHERE product_id = ?1 ORDER BY observed_at ASC",
        )
        .map_err(database_error)?;
    let rows = statement
        .query_map([product_id], |row| {
            Ok(PriceHistoryRecord {
                id: row.get(0)?,
                product_id: row.get(1)?,
                store_id: row.get(2)?,
                price: row.get(3)?,
                currency: row.get(4)?,
                observed_at: row.get(5)?,
            })
        })
        .map_err(database_error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn delete_price_history(database: State<'_, DatabaseState>, id: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM price_history WHERE id = ?1", [id])
        .map_err(database_error)?;
    Ok(())
}

#[tauri::command]
pub fn upsert_setting(
    database: State<'_, DatabaseState>,
    setting: SettingInput,
) -> Result<SettingRecord, String> {
    let connection = lock_connection(&database)?;
    connection
        .execute(
            "INSERT INTO settings (key, value) VALUES (?1, ?2)
             ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP",
            params![setting.key, setting.value],
        )
        .map_err(database_error)?;
    get_setting_by_key(&connection, &setting.key)
}

#[tauri::command]
pub fn list_settings(database: State<'_, DatabaseState>) -> Result<Vec<SettingRecord>, String> {
    let connection = lock_connection(&database)?;
    let mut statement = connection
        .prepare("SELECT key, value, updated_at FROM settings ORDER BY key ASC")
        .map_err(database_error)?;
    let rows = statement
        .query_map([], |row| {
            Ok(SettingRecord {
                key: row.get(0)?,
                value: row.get(1)?,
                updated_at: row.get(2)?,
            })
        })
        .map_err(database_error)?;
    rows.collect::<Result<Vec<_>, _>>().map_err(database_error)
}

#[tauri::command]
pub fn delete_setting(database: State<'_, DatabaseState>, key: String) -> Result<(), String> {
    let connection = lock_connection(&database)?;
    connection
        .execute("DELETE FROM settings WHERE key = ?1", [key])
        .map_err(database_error)?;
    Ok(())
}

fn get_shopping_list_by_id(
    connection: &rusqlite::Connection,
    id: &str,
) -> Result<ShoppingListRecord, String> {
    connection
        .query_row(
            "SELECT id, name, created_at, updated_at FROM shopping_lists WHERE id = ?1",
            [id],
            |row| {
                Ok(ShoppingListRecord {
                    id: row.get(0)?,
                    name: row.get(1)?,
                    created_at: row.get(2)?,
                    updated_at: row.get(3)?,
                })
            },
        )
        .map_err(database_error)
}

fn get_shopping_list_item_by_id(
    connection: &rusqlite::Connection,
    id: &str,
) -> Result<ShoppingListItemRecord, String> {
    connection
        .query_row(
            "SELECT id, list_id, product_id, label, quantity_label, checked, sort_order, created_at, updated_at
             FROM shopping_list_items WHERE id = ?1",
            [id],
            |row| {
                Ok(ShoppingListItemRecord {
                    id: row.get(0)?,
                    list_id: row.get(1)?,
                    product_id: row.get(2)?,
                    label: row.get(3)?,
                    quantity_label: row.get(4)?,
                    checked: row.get::<_, i64>(5)? != 0,
                    sort_order: row.get(6)?,
                    created_at: row.get(7)?,
                    updated_at: row.get(8)?,
                })
            },
        )
        .map_err(database_error)
}

fn touch_shopping_list(connection: &rusqlite::Connection, list_id: &str) -> Result<(), String> {
    connection
        .execute(
            "UPDATE shopping_lists SET updated_at = CURRENT_TIMESTAMP WHERE id = ?1",
            [list_id],
        )
        .map_err(database_error)?;
    Ok(())
}

fn get_product_by_id(connection: &rusqlite::Connection, id: &str) -> Result<ProductRecord, String> {
    connection
        .query_row(
            "SELECT id, name, description, brand, category, image_url, quantity_label, updated_at FROM products WHERE id = ?1",
            [id],
            map_product,
        )
        .map_err(database_error)
}

fn map_product(row: &rusqlite::Row<'_>) -> rusqlite::Result<ProductRecord> {
    Ok(ProductRecord {
        id: row.get(0)?,
        name: row.get(1)?,
        description: row.get(2)?,
        brand: row.get(3)?,
        category: row.get(4)?,
        image_url: row.get(5)?,
        quantity_label: row.get(6)?,
        updated_at: row.get(7)?,
    })
}

fn get_store_by_id(connection: &rusqlite::Connection, id: &str) -> Result<StoreRecord, String> {
    connection
        .query_row(
            "SELECT id, name, logo, color, address, distance_km, open_until, updated_at FROM stores WHERE id = ?1",
            [id],
            map_store,
        )
        .map_err(database_error)
}

fn map_store(row: &rusqlite::Row<'_>) -> rusqlite::Result<StoreRecord> {
    Ok(StoreRecord {
        id: row.get(0)?,
        name: row.get(1)?,
        logo: row.get(2)?,
        color: row.get(3)?,
        address: row.get(4)?,
        distance_km: row.get(5)?,
        open_until: row.get(6)?,
        updated_at: row.get(7)?,
    })
}

fn get_favorite_by_target(
    connection: &rusqlite::Connection,
    target_type: &str,
    target_id: &str,
) -> Result<FavoriteRecord, String> {
    connection
        .query_row(
            "SELECT id, target_type, target_id, created_at FROM favorites WHERE target_type = ?1 AND target_id = ?2",
            params![target_type, target_id],
            |row| {
                Ok(FavoriteRecord {
                    id: row.get(0)?,
                    target_type: row.get(1)?,
                    target_id: row.get(2)?,
                    created_at: row.get(3)?,
                })
            },
        )
        .map_err(database_error)
}

fn get_offer_cache_by_id(
    connection: &rusqlite::Connection,
    id: &str,
) -> Result<OfferCacheRecord, String> {
    connection
        .query_row(
            "SELECT id, query_key, payload, expires_at, updated_at FROM offers_cache WHERE id = ?1",
            [id],
            |row| {
                Ok(OfferCacheRecord {
                    id: row.get(0)?,
                    query_key: row.get(1)?,
                    payload: row.get(2)?,
                    expires_at: row.get(3)?,
                    updated_at: row.get(4)?,
                })
            },
        )
        .map_err(database_error)
}

fn get_price_history_by_id(
    connection: &rusqlite::Connection,
    id: &str,
) -> Result<PriceHistoryRecord, String> {
    connection
        .query_row(
            "SELECT id, product_id, store_id, price, currency, observed_at FROM price_history WHERE id = ?1",
            [id],
            |row| {
                Ok(PriceHistoryRecord {
                    id: row.get(0)?,
                    product_id: row.get(1)?,
                    store_id: row.get(2)?,
                    price: row.get(3)?,
                    currency: row.get(4)?,
                    observed_at: row.get(5)?,
                })
            },
        )
        .map_err(database_error)
}

fn get_setting_by_key(
    connection: &rusqlite::Connection,
    key: &str,
) -> Result<SettingRecord, String> {
    connection
        .query_row(
            "SELECT key, value, updated_at FROM settings WHERE key = ?1",
            [key],
            |row| {
                Ok(SettingRecord {
                    key: row.get(0)?,
                    value: row.get(1)?,
                    updated_at: row.get(2)?,
                })
            },
        )
        .map_err(database_error)
}
