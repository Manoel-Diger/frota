import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { maintenanceSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const manutencao = await prisma.maintenanceOrder.findUnique({ where: { id: params.id } });
  if (!manutencao) return NextResponse.json({ message: 'Manutenção não encontrada' }, { status: 404 });
  return NextResponse.json(manutencao);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const validated = maintenanceSchema.parse(data);
    const manutencao = await prisma.maintenanceOrder.update({ where: { id: params.id }, data: validated });
    return NextResponse.json(manutencao);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.maintenanceOrder.delete({ where: { id: params.id } });
    return NextResponse.json({ message: 'Manutenção removida' });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
