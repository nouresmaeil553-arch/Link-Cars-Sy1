'use client';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import { FORMS, DUR } from '@/lib/forms';
import { PRE, waLink } from '@/lib/shared';

export default function FormPage({ kind }: { kind: 'sell' | 'request' | 'rent' }) {
  const def = FORMS[kind];
  const key = 'draft_' + kind;
  const [v, setV] = useState<Record<string, string>>(kind === 'rent' ? { rtype: 'يومي', dur: '1' } : {});
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const s = localStorage.getItem(key); if (s) setV((o) => ({ ...o, ...JSON.parse(s) })); } catch {} setReady(true); }, [key]);
  useEffect(() => { if (ready) try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [v, ready, key]);
  const rt = v.rtype || 'يومي';
  const label = (k: string, l: string) => (kind === 'rent' && k === 'dur' ? DUR[rt][0] : l);
  const send = () => {
    if (!v.name?.trim() || !v.phone?.trim()) return alert('الاسم ورقم الهاتف مطلوبان');
    if (kind === 'rent') { const n = +v.dur, max = DUR[rt][1]; if (!n || n < 1 || n > max) return alert(`أدخل مدة صحيحة (من 1 إلى ${max})`); }
    const lines = def.fields.filter((f) => v[f.k]).map((f) => `• ${label(f.k, f.l).replace(' *', '').replace(' (1 - 29)', '')}: ${v[f.k]}`);
    window.open(waLink(`${PRE} | ${def.title}\n\n${lines.join('\n')}`), '_blank');
  };
  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl p-3">
        <h1 className="mb-3 text-xl font-extrabold text-brand">{def.title}</h1>
        <div className="space-y-2">
          {def.fields.map((f) => (
            <div key={f.k}>
              <label className="lbl">{label(f.k, f.l)}</label>
              {f.t === 's' ? <select className="inp" value={v[f.k] || ''} onChange={(e) => setV({ ...v, [f.k]: e.target.value })}><option value="">اختر</option>{f.o!.map((o) => <option key={o}>{o}</option>)}</select>
                : f.t === 'a' ? <textarea className="inp" rows={3} value={v[f.k] || ''} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} />
                : <input className="inp" type={f.t === 'n' ? 'number' : f.t === 'd' ? 'datetime-local' : f.t === 'tel' ? 'tel' : 'text'} min={f.k === 'dur' ? 1 : undefined} max={f.k === 'dur' ? DUR[rt][1] : undefined} value={v[f.k] || ''} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} />}
            </div>
          ))}
        </div>
        {def.note && <div className="my-3 rounded-xl border border-r-4 border-brand bg-soft p-2.5 text-sm">{def.note}</div>}
        <button className="btn-wa mt-3" onClick={send}>إرسال عبر واتساب</button>
      </main>
    </>
  );
}
