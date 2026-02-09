/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "#ef3966",
                luxury: {
                    gold: "#D4AF37",
                    pink: "#ef3966",
                }
            },
            fontFamily: {
                jakarta: ["var(--font-jakarta)"],
            },
        },
    },
    plugins: [],
};
