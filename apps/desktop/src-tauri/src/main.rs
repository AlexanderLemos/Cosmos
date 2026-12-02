//! COSMOS Desktop: a thin Tauri 2 shell. All product rules live in TypeScript
//! (`packages/core`) and run inside the WebView, the same code as the web app.

// Hide the console window on Windows release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running COSMOS");
}
