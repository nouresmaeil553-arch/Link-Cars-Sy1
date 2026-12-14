import Link from 'next/link';
import CarArt from '@/components/CarArt';
import { Car, carName, money } from '@/lib/shared';
export function Price({ c }: { c: Car }) {
  if (c.price_usd) return <>{money(c.price_usd)}</>;
  if (c.rent_daily_usd) return <><small className="text-xs font-normal text-gray-500">من</small> {money(c.rent_daily_usd)} <small className="text-xs font-normal text-gray-500">/ يوم</small></>;
  return <>—</>;
}
export default function CarCard({ c }: { c: Car }) {
  const badge = c.status === 'sold' ? ['مباعة', 'bg-[#8C2B25]'] : c.status === 'reserved' ? ['محجوزة', 'bg-[#8A6A1F]'] : c.listing_type === 'rent' ? ['للإيجار', 'bg-ink'] : ['للبيع', 'bg-brand'];
  const im = c.images?.[0];
  return (
    <Link href={`/cars/${c.id}`} className="card relative block hover:border-brand">
      <div className="flex h-[132px] items-center justify-center bg-[#E8ECE9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {im ? <img src={im.thumb_url} alt={carName(c)} loading="lazy" className="h-full w-full object-cover" /> : <CarArt />}
      </div>
      <span className={`absolute right-2.5 top-2.5 rounded px-2 py-0.5 text-[11px] font-semibold text-white ${badge[1]}`}>{badge[0]}</span>
      <div className="px-3.5 pb-3.5 pt-3">
        <h3 className="text-base font-semibold">{c.make} {c.model}</h3>
        <div className="mt-0.5 text-xs text-gray-600"><bdi>#{c.ref_code}</bdi> - {c.governorate}</div>
        <div className="my-2.5 flex border-y border-line text-center text-[11px] text-gray-600">
          <span className="flex-1 py-1.5"><b className="block text-[13px] font-semibold text-ink">{c.manufacture_year ?? '—'}</b>سنة الصنع</span>
          <span className="flex-1 border-r border-line py-1.5"><b className="block text-[13px] font-semibold text-ink">{(c.mileage_km ?? 0).toLocaleString('en')}</b>كم</span>
          <span className="flex-1 border-r border-line py-1.5"><b className="block text-[13px] font-semibold text-ink">{c.transmission ?? '—'}</b>ناقل الحركة</span>
        </div>
        <div className="text-[19px] font-bold"><Price c={c} /></div>
      </div>
    </Link>
  );
}
