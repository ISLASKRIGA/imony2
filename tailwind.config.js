/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Apple-style Light Palette
                background: "#F2F2F7", // iOS System Gray 6 (Light)
                surface: "#FFFFFF",
                primary: "#007AFF", // iOS Blue
                secondary: "#5856D6", // iOS Indigo
                danger: "#FF3B30", // iOS Red
                success: "#34C759", // iOS Green
                warning: "#FF9500", // iOS Orange
                text: "#1C1C1E", // iOS System Gray (Dark)
                muted: "#8E8E93", // iOS System Gray 2
                card: "#FFFFFF",
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'pulse-slow': 'pulse 3s infinite',
                'bounce-soft': 'bounceSoft 2s infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                bounceSoft: {
                    '0%, 100%': { transform: 'translateY(-2%)' },
                    '50%': { transform: 'translateY(0)' },
                }
            },
            boxShadow: {
                'apple': '0 4px 20px rgba(0, 0, 0, 0.05)',
                'apple-hover': '0 10px 30px rgba(0, 0, 0, 0.08)',
                'inner-light': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.02)',
            }
        },
    },
    plugins: [],
}
