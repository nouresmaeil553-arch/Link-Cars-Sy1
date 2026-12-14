export default function CarArt({ w = 92 }: { w?: number }) {
  return (
    <svg viewBox="0 0 120 44" width={w} fill="none" stroke="#8D9A92" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 35H9c-2 0-3-1-3-3v-6c0-2 1-3 3-3.5L26 19 38 8c1-1 2-1.5 4-1.5h36c2 0 3 .5 4 1.5l13 11 15 3.5c2 .5 3 1.5 3 3.5v6c0 2-1 3-3 3h-8M81 35H39M40 19l7-10h26l9 10z" />
      <circle cx="28" cy="35" r="8" /><circle cx="92" cy="35" r="8" />
    </svg>
  );
}
