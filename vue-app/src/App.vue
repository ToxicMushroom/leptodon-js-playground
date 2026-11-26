<script setup lang="ts">
import { ref } from "vue";
import LeptodonDatePicker from "./components/LeptodonDatePicker.vue";

const date = ref<string | null>("2026-11-25");
const min = ref<string | null>(null);
const max = ref<string | null>(null);
</script>

<template>
    <main class="mx-auto max-w-xl space-y-6 p-8 font-sans">
        <h1 class="text-2xl font-bold">Leptodon DatePicker</h1>

        <section class="space-y-2 rounded-lg border border-gray-200 p-4">
            <h2 class="font-semibold">Rendered by Leptos (WASM)</h2>
            <LeptodonDatePicker
                v-model="date"
                label="Pick a date"
                :min="min"
                :max="max"
            />
        </section>

        <section class="space-y-3 rounded-lg border border-gray-200 p-4">
            <h2 class="font-semibold">Rendered by Vue</h2>
            <p>
                Bound value:
                <strong data-testid="vue-value">{{ date ?? "none" }}</strong>
            </p>
            <label class="flex items-center gap-2">
                Set date from Vue
                <input
                    v-model="date"
                    type="date"
                    class="rounded border px-2 py-1"
                />
                <button class="rounded border px-2 py-1" @click="date = null">
                    Clear
                </button>
            </label>
            <label class="flex items-center gap-2">
                Min
                <input
                    v-model="min"
                    type="date"
                    class="rounded border px-2 py-1"
                />
            </label>
            <label class="flex items-center gap-2">
                Max
                <input
                    v-model="max"
                    type="date"
                    class="rounded border px-2 py-1"
                />
            </label>
        </section>
    </main>
</template>
