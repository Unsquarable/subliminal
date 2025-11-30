/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    safelist: [
        'w-11',
        'h-6',
        'h-5',
        'w-5',
        'translate-x-5',
        'peer-checked:translate-x-5',
        'peer-checked:bg-green-600',
        'peer-focus:ring-2',
        'peer-focus:ring-green-500',
    ],
    theme: {
        extend: {
            colors: {
                'bg-primary': '#121212',
                'bg-secondary': '#1E1E1E',
                'bg-tertiary': '#2C2C2C',
                'accent': '#D0BCFF',
                'accent-hover': '#E8DEF8',
                'on-accent': '#381E72',
            },
            width: {
                '11': '2.75rem', // 44px - ensure w-11 is available
            },
            height: {
                '6': '1.5rem', // 24px - ensure h-6 is available
            },
        },
    },
    plugins: [],
}
