export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "matrix-black": "#000000",
        "matrix-green": "#00FF00",
        "matrix-dark": "#0D0208",
        "matrix-glow": "#00FF41",
        "soft-violet": "#2ECC71",
        "emerald": "#2ECC71",
        "dark-glass": "rgba(13, 2, 8, 0.85)"
      },
      animation: {
        "glow": "glow 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite"
      },
      keyframes: {
        "glow": {
          "0%, 100%": { "box-shadow": "0 0 20px rgba(0, 255, 65, 0.3)" },
          "50%": { "box-shadow": "0 0 30px rgba(0, 255, 65, 0.6)" }
        },
        "float": {
          "0%, 100%": { "transform": "translateY(0)" },
          "50%": { "transform": "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
}
