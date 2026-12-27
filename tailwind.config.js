/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Option A — Premium Traditional Luxury Palette
        lux: {
          ivory: '#FAF6EF',
          parchment: '#F3ECE0',
          beige: '#E8DEC9',
          sand: '#D9CBB0',
          maroon: '#4A121C',
          'maroon-deep': '#330B13',
          'maroon-soft': '#6A212E',
          gold: '#B58D4F',
          'gold-light': '#D4B47C',
          'gold-pale': '#EFE4CE',
          ink: '#241A17',
          muted: '#66564E',
          border: '#DFD2BC',
        },
        // Option B — Modern Spiritual Technology Palette
        mod: {
          white: '#FFFFFF',
          canvas: '#F7F5F2',
          surface: '#F1EEE9',
          saffron: '#EA580C',
          'saffron-deep': '#C2410C',
          'saffron-soft': '#FFF1E8',
          amber: '#D97706',
          charcoal: '#111827',
          'charcoal-soft': '#1F2937',
          slate: '#4B5563',
          muted: '#6B7280',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        'lux-display': ['"Cormorant Garamond"', 'Georgia', 'serif'],
        'lux-body': ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        'mod-display': ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        'mod-body': ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'lux-card': '0 14px 40px -20px rgba(74, 18, 28, 0.16)',
        'lux-soft': '0 8px 24px -12px rgba(36, 26, 23, 0.10)',
        'mod-card': '0 1px 2px rgba(17, 24, 39, 0.04), 0 8px 24px -16px rgba(17, 24, 39, 0.10)',
        'mod-float': '0 20px 50px -20px rgba(17, 24, 39, 0.18)',
      },
      borderRadius: {
        arch: '999px 999px 12px 12px',
      },
    },
  },
  plugins: [],
};
