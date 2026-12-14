import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: '#0B4D26', soft: '#E9F0EB', ink: '#14201A', line: '#D9DEDA', paper: '#F4F6F4' }, borderRadius: { lg: '4px', xl: '6px', '2xl': '8px' } } }, plugins: [] } satisfies Config;
