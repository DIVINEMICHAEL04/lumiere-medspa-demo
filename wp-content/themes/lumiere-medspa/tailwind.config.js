/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.php", "./assets/js/**/*.js"],
    theme: {
        extend: {
            colors: {
                alabaster: "#FAF8F5",
                sand: "#EFECE6",
                espresso: "#1C1917",
                taupe: "#6E655F",
                champagne: "#B89B72",
                "champagne-dark": "#9A7E56",
            },
            fontFamily: {
                serif: ["Cormorant Garamond", "Georgia", "serif"],
                sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
            },
        },
    },
    plugins: [],
};