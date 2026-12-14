import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { getCar, updateCar, setStatus, removeCar } from '@/lib/db';
import { deleteCarImage } from '@/lib/storage';
export const dynamic = 'force-dynamic';
type Ctx = { params: { id: string } };
const no = () => NextResponse.json({ error: 'unauthorized' }, { status: 401 });

export async function GET(_: Request, { params }: Ctx) {
  const c = await getCar(Number(params.id));
  return c ? NextResponse.json(c) : NextResponse.json({ error: 'not found' }, { status: 404 });
}
export async function PUT(req: Request, { params }: Ctx) {
  if (!isAdmin()) return no();
  const b = await req.json();
  if (!b.make || !b.model) return NextResponse.json({ error: 'الشركة والموديل مطلوبان' }, { status: 400 });
  const c = await updateCar(Number(params.id), b);
  return c ? NextResponse.json(c) : NextResponse.json({ error: 'not found' }, { status: 404 });
}
export async function PATCH(req: Request, { params }: Ctx) {
  if (!isAdmin()) return no();
  const { status } = await req.json();
  if (!['available', 'reserved', 'sold'].includes(status)) return NextResponse.json({ error: 'bad status' }, { status: 400 });
  const c = await setStatus(Number(params.id), status);
  return c ? NextResponse.json(c) : NextResponse.json({ error: 'not found' }, { status: 404 });
}
export async function DELETE(_: Request, { params }: Ctx) {
  if (!isAdmin()) return no();
  const c: any = await removeCar(Number(params.id));
  for (const im of c?.images || []) { await deleteCarImage(im.key).catch(() => {}); await deleteCarImage(im.thumb_key).catch(() => {}); }
  return NextResponse.json({ ok: true });
}
