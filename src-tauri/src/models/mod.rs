use serde::Serialize;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AppStatus {
    pub app_name: String,
    pub database_ready: bool,
    pub market_data_source: String,
    pub offline_cache_ready: bool,
}
