const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, width: 18, height: 18, viewBox: '0 0 24 24' };
export const CarIcon = () => <svg {...P}><path d="M5 17v-5l2-5h10l2 5v5M3 17h18M7 17v2M17 17v2M6 12h12" /></svg>;
export const SearchIcon = () => <svg {...P}><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></svg>;
export const KeyIcon = () => <svg {...P}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3" /></svg>;
