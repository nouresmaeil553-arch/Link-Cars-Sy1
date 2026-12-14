import { getDatabase } from '@netlify/database';

// الجدول يُنشأ عبر الهجرة netlify/database/migrations عند كل نشر (لا DDL داخل الكود).
export async function db() {
  const d = getDatabase();
  return {
    query: async (text: string, params: unknown[] = []): Promise<any[]> => {
      const r: any = await d.sql.unsafe(text, params);
      return Array.isArray(r) ? r : (r?.rows ?? []);
    },
  };
}

export const COLS = ['listing_type','status','make','model','trim','manufacture_year','registration_year','color','fuel_type','transmission','engine_size','mileage_km','paint_status','customs_status','governorate','transfer_type','price_usd','is_negotiable','accepts_trade','rent_daily_usd','rent_weekly_usd','rent_monthly_usd','notes'];
const NUM = new Set(['manufacture_year','registration_year','mileage_km','price_usd','rent_daily_usd','rent_weekly_usd','rent_monthly_usd']);
const BOOL = new Set(['is_negotiable','accepts_trade']);
function vals(b: any) {
  return COLS.map((c) => {
    const v = b[c];
    if (BOOL.has(c)) return !!v;
    if (v === '' || v === undefined || v === null) return c === 'listing_type' ? 'sale' : c === 'status' ? 'available' : null;
    return NUM.has(c) ? (Number(v) || null) : String(v);
  });
}
export async function listCars() { const s = await db(); return s.query('SELECT * FROM cars ORDER BY id DESC'); }
export async function getCar(id: number) { const s = await db(); const r = await s.query('SELECT * FROM cars WHERE id=$1', [id]); return r[0] || null; }
export async function insertCar(b: any) {
  const s = await db();
  const ph = COLS.map((_, i) => '$' + (i + 1)).join(',');
  const r = await s.query(`INSERT INTO cars (${COLS.join(',')},images) VALUES (${ph},$${COLS.length + 1}::jsonb) RETURNING *`, [...vals(b), JSON.stringify(b.images || [])]);
  return r[0];
}
export async function updateCar(id: number, b: any) {
  const s = await db();
  const set = COLS.map((c, i) => `${c}=$${i + 1}`).join(',');
  const r = await s.query(`UPDATE cars SET ${set},images=$${COLS.length + 1}::jsonb,updated_at=now() WHERE id=$${COLS.length + 2} RETURNING *`, [...vals(b), JSON.stringify(b.images || []), id]);
  return r[0] || null;
}
export async function setStatus(id: number, status: string) {
  const s = await db();
  const r = await s.query('UPDATE cars SET status=$1,updated_at=now() WHERE id=$2 RETURNING *', [status, id]);
  return r[0] || null;
}
export async function removeCar(id: number) { const s = await db(); const r = await s.query('DELETE FROM cars WHERE id=$1 RETURNING *', [id]); return r[0] || null; }
