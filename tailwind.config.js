/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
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
