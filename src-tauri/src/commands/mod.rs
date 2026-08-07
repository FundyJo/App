use crate::{models::AppStatus, services::market_data::MARKETGURU_SOURCE_NAME};

#[tauri::command]
pub fn app_status() -> AppStatus {
    AppStatus {
        app_name: "SmartShop".to_string(),
        database_ready: true,
        market_data_source: MARKETGURU_SOURCE_NAME.to_string(),
        offline_cache_ready: true,
    }
}
