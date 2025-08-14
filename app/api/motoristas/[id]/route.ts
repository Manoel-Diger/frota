import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { driverSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const motorista = await prisma.driver.findUnique({ where: { id: params.id } });
  if (!motorista) return NextResponse.json({ message: 'Motorista não encontrado' }, { status: 404 });
  return NextResponse.json(motorista);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const validated = driverSchema.parse(data);
    const motorista = await prisma.driver.update({ where: { id: params.id }, data: validated });
    return NextResponse.json(motorista);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.driver.delete({ where: { id: params.id } });
    return NextResponse.json({ message: 'Motorista removido' });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
