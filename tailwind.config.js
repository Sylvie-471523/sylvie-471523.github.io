/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        ink: '#242424',
        'ink-soft': '#4A4A46',
        muted: '#6B7480',
        'slate-blue': '#7C8794',
        pkured: '#8C1D2C',
        hair: '#E3E0D9',
        'hair-strong': '#CDCAC1',
        wash: '#F2F0EB',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif'],
        serif: ['EB Garamond', 'Georgia', 'Times New Roman', 'serif'],
        serifcn: ['Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', 'SimSun', 'serif'],
      },
      maxWidth: {
        site: '1280px',
        read: '760px',
      },
      letterSpacing: {
        wider2: '0.16em',
      },
    },
  },
  plugins: [],
}
