/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#3b82f6", // Blue for tech/trust
                secondary: "#8b5cf6", // Violet for AI/innovation
                dark: "#0a0a0a", // Deep background
                light: "#f3f4f6", // Text
                "dark-card": "#111111",
                "dark-hover": "#1a1a1a",
                accent: "#f97316", // Orange for highlights (sparing use)
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
