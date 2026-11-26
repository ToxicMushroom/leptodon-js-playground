/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,ts}',
    // leptodon's sources
    './.tailwind',
  ],
  darkMode: 'selector',
  theme: {
    extend: {
      // colors used by leptodon
      colors: {
        'oa-blue-lighter': '#5bb8dc',
        'oa-blue': '#32a6d3',
        'oa-blue-darker': '#00729c',
        'oa-red': '#e52323',
        'oa-red-darker': '#be1717',
        'oa-gray': '#e6e6e6',
        'oa-gray-mid': '#d6d6d6',
        'oa-gray-darker': '#c3c3c3',
        success: 'var(--success)',
        'success-soft': 'var(--success-soft)',
        warning: 'var(--warning)',
        'warning-soft': 'var(--warning-soft)',
        danger: 'var(--danger)',
        'danger-soft': 'var(--danger-soft)',
      },
    },
  },
}
