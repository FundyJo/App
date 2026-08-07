use tauri::Manager;

mod commands;
mod database;
mod models;
mod services;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::app_status,
            commands::list_shopping_lists,
            commands::create_shopping_list,
            commands::update_shopping_list,
            commands::delete_shopping_list,
            commands::list_shopping_list_items,
            commands::add_shopping_list_item,
            commands::update_shopping_list_item,
            commands::set_shopping_list_item_checked,
            commands::delete_shopping_list_item,
            commands::upsert_product,
            commands::list_products,
            commands::delete_product,
            commands::upsert_store,
            commands::list_stores,
            commands::delete_store,
            commands::add_favorite,
            commands::list_favorites,
            commands::delete_favorite,
            commands::upsert_offer_cache,
            commands::list_offer_cache,
            commands::delete_offer_cache,
            commands::add_price_history,
            commands::list_price_history,
            commands::delete_price_history,
            commands::upsert_setting,
            commands::list_settings,
            commands::delete_setting
        ])
        .setup(|app| {
            let database = database::initialize(app.handle())?;
            app.manage(database);

            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
