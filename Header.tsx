import Link from 'next/link';
import { OFFICE, PRE, waLink } from '@/lib/shared';
export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 bg-brand px-4 py-2.5 text-white">
      <Link href="/" className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt={OFFICE} width={40} height={40} className="h-10 w-10 rounded-xl bg-white p-0.5" />
        <div><div className="text-[17px] font-bold leading-tight">{OFFICE}</div><div className="text-xs opacity-75">قسم السيارات</div></div>
      </Link>
      <a href={waLink(PRE)} target="_blank" rel="noopener" className="mr-auto rounded-xl bg-white px-3.5 py-2 text-[13px] font-semibold text-brand">تواصل عبر واتساب</a>
    </header>
  );
}
