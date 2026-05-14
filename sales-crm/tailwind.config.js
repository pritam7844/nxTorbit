/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crm: {
          sidebar:        '#0b5e5e',
          'sidebar-end':  '#042e2e',
          'sidebar-dark': '#0a5555',
          'sidebar-hover': 'rgba(255,255,255,0.10)',
          'sidebar-active': 'rgba(255,255,255,0.16)',
          primary:        '#0d6b6b',
          'primary-dark': '#0a5555',
          'primary-hover':'#0f7a7a',
          light:          '#e6f4f4',
          'light-2':      '#f0f9f9',
          link:           '#0d6b6b',
          text:           '#1a1c1e',
          muted:          '#6b7280',
          border:         '#e5e7eb',
          bg:             '#f0f2f4',
          'kpi-blue':     '#3b82f6',
          'kpi-amber':    '#f59e0b',
          'kpi-violet':   '#8b5cf6',
          'kpi-rose':     '#f43f5e',
          'kpi-emerald':  '#10b981',
          'kpi-cyan':     '#06b6d4',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Nunito Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '12px',
        '3xl': '16px',
      },
    },
  },
  plugins: [],
};
