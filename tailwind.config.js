/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            fontFamily: { sans: ['Lato', 'Inter', 'sans-serif'] },
            colors: {
                brand: {
                    navy: "#1E3557",
                    blue: "#60A8EF",
                    yellow: "#F1B61F",
                    gray: "#F8F8FB",
                    border: "#DBDEE5",
                    text: "#333333",
                    muted: "#6b7280",
                },
                status: {
                    new: "#60A8EF",
                    contacted: "#F1B61F",
                    converted: "#10B35E",
                    lost: "#AC1620",
                }
            },
            boxShadow: {
                'card': '0 2px 4px rgba(0,0,0,0.05)',
                'header': '0 1px 2px rgba(0,0,0,0.05)'
            },
            fontSize: {
                'xxs': '0.65rem',
                'xs': '0.75rem',
                'sm': '0.85rem',
                'base': '0.95rem',
            }
        },
    },
    plugins: [],
}
