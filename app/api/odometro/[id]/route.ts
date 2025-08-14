import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const leitura = await prisma.odometerReading.findUnique({ where: { id: params.id } });
  if (!leitura) return NextResponse.json({ message: 'Leitura não encontrada' }, { status: 404 });
  return NextResponse.json(leitura);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const leitura = await prisma.odometerReading.update({ where: { id: params.id }, data });
    return NextResponse.json(leitura);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.odometerReading.delete({ where: { id: params.id } });
    return NextResponse.json({ message: 'Leitura removida' });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
