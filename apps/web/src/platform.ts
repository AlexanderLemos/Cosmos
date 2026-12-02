/** Where the interface is running. The desktop app is the same build inside Tauri. */
export type Platform = "desktop" | "web";

export const platform: Platform =
  typeof window !== "undefined" && "__TAURI_INTERNALS__" in window ? "desktop" : "web";
