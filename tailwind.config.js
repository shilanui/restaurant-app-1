/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* primary-20 */
        input: "var(--color-input)", /* beige */
        ring: "var(--color-ring)", /* saddle-brown */
        background: "var(--color-background)", /* cream */
        foreground: "var(--color-foreground)", /* dark-brown */
        primary: {
          DEFAULT: "var(--color-primary)", /* saddle-brown */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* chocolate */
          foreground: "var(--color-secondary-foreground)", /* white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* indian-red */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* beige */
          foreground: "var(--color-muted-foreground)", /* warm-gray */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* coral */
          foreground: "var(--color-accent-foreground)", /* white */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* white */
          foreground: "var(--color-popover-foreground)", /* dark-brown */
        },
        card: {
          DEFAULT: "var(--color-card)", /* beige */
          foreground: "var(--color-card-foreground)", /* dark-brown */
        },
        success: {
          DEFAULT: "var(--color-success)", /* forest-green */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* goldenrod */
          foreground: "var(--color-warning-foreground)", /* dark-brown */
        },
        error: {
          DEFAULT: "var(--color-error)", /* indian-red */
          foreground: "var(--color-error-foreground)", /* white */
        },
        cta: {
          DEFAULT: "var(--color-cta)", /* crimson */
          foreground: "var(--color-cta-foreground)", /* white */
        },
        trust: {
          DEFAULT: "var(--color-trust)", /* dark-olive-green */
          foreground: "var(--color-trust-foreground)", /* white */
        },
      },
      fontFamily: {
        headline: ["var(--font-headline)"],
        body: ["var(--font-body)"],
        cta: ["var(--font-cta)"],
        accent: ["var(--font-accent)"],
      },
      spacing: {
        'xs': 'var(--spacing-xs)',
        'sm': 'var(--spacing-sm)',
        'md': 'var(--spacing-md)',
        'lg': 'var(--spacing-lg)',
        'xl': 'var(--spacing-xl)',
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "slide-in-left": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        "slide-up": {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "pulse-subtle": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
        "steam": {
          "0%": { opacity: "0.3", transform: "translateY(0)" },
          "100%": { opacity: "0.8", transform: "translateY(-20px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-in-left": "slide-in-left 0.3s ease-out",
        "slide-up": "slide-up 0.3s ease-out",
        "pulse-subtle": "pulse-subtle 2s ease-in-out infinite",
        "steam": "steam 4s ease-in-out infinite",
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(139, 69, 19, 0.15)',
        'warm-lg': '0 8px 40px rgba(139, 69, 19, 0.2)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}