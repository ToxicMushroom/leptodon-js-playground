use wasm_bindgen::prelude::*;

pub use leptodon::date_picker::mount;
pub use leptodon::date_picker::DatePickerHandle;

#[wasm_bindgen(start)]
fn start() {
    console_error_panic_hook::set_once();
}
