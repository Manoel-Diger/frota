import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { vehicleSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const veiculo = await prisma.vehicle.findUnique({ where: { id: params.id } });
  if (!veiculo) return NextResponse.json({ message: 'Veículo não encontrado' }, { status: 404 });
  return NextResponse.json(veiculo);
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await request.json();
    const validated = vehicleSchema.parse(data);
    const veiculo = await prisma.vehicle.update({ where: { id: params.id }, data: validated });
    return NextResponse.json(veiculo);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.vehicle.delete({ where: { id: params.id } });
    return NextResponse.json({ message: 'Veículo removido' });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
