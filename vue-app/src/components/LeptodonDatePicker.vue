<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from "vue";
import type { DatePickerHandle } from "rust-wasm-lib";

// yyyy-mm-dd or null
const model = defineModel<string | null>({ default: null });
const props = defineProps<{
    label?: string;
    min?: string | null;
    max?: string | null;
}>();

const host = useTemplateRef<HTMLDivElement>("host");
let handle: DatePickerHandle | undefined;
let unmounted = false;

onMounted(async () => {
    const { default: init, mount } = await import("rust-wasm-lib");
    await init();
    if (unmounted || !host.value) return;
    host.value.textContent = "";
    handle = mount(
        host.value,
        {
            label: props.label,
            value: model.value,
            min: props.min,
            max: props.max,
        },
        // Rust -> JS
        (value: string | null) => {
            model.value = value;
        },
    );
});

// JS -> Rust: forward prop changes into Leptos signals.
watch(model, (v) => handle?.set_value(v));
watch(
    () => props.label,
    (v) => handle?.set_label(v),
);
watch(
    () => props.min,
    (v) => handle?.set_min(v),
);
watch(
    () => props.max,
    (v) => handle?.set_max(v),
);

onBeforeUnmount(() => {
    unmounted = true;
    handle?.unmount();
    handle = undefined;
});
</script>

<template>
    <div ref="host">Loading Leptodon…</div>
</template>
