import init, { mount } from "./pkg/rust_wasm_lib.js";
 
const state = {
  date: "2026-11-25",
  min: null,
  max: null,
  label: "Pick a date",
};

const host = document.getElementById("picker-host");
const valueEl = document.getElementById("js-value");

// Render the rust state to the JS controlled DOM element.
function renderDate() {
  valueEl.textContent = state.date ?? "none";
}

renderDate();

// Start downloading the wasm blob.
await init();

// Clear the loading text.
host.innerText = "";

/** @type {import("./pkg/rust_wasm_lib.js").DatePickerHandle | undefined} */
let handle = mount(
  host,
  {
    label: state.label,
    value: state.date,
    min: state.min,
    max: state.max,
  },
  // callback: rust -> js
  (value) => {
    state.date = value;
    renderDate();
  },
);

window.leptodon = { get handle() { return handle; }, state };
 