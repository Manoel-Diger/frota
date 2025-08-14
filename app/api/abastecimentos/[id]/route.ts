import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const abastecimento = await prisma.fuelLog.findUnique({ where: { id: params.id } });
  if (!abastecimento) return NextResponse.json({ message: 'Abastecimento não encontrado' }, { status: 404 });
  return NextResponse.json(abastecimento);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const abastecimento = await prisma.fuelLog.update({ where: { id: params.id }, data });
    return NextResponse.json(abastecimento);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.fuelLog.delete({ where: { id: params.id } });
    return NextResponse.json({ message: 'Abastecimento removido' });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
