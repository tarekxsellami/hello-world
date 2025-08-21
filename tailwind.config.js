/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        cloud1: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(20px)" },
        },
        cloud2: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-30px)" },
        },
        cloud3: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(15px)" },
        },
        cloud4: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-20px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3", filter: "brightness(0.8)" },
          "50%": { opacity: "1", filter: "brightness(1.5)" },
        },
      },
      animation: {
        cloud1: "cloud1 10s ease-in-out infinite",
        cloud2: "cloud2 14s ease-in-out infinite",
        cloud3: "cloud3 12s ease-in-out infinite",
        cloud4: "cloud4 16s ease-in-out infinite",
        twinkle: "twinkle 2s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
