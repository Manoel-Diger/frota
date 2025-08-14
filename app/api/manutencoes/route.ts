import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { maintenanceSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function GET() {
  const manutencoes = await prisma.maintenanceOrder.findMany();
  return NextResponse.json(manutencoes);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const validated = maintenanceSchema.parse(data);
    const manutencao = await prisma.maintenanceOrder.create({ data: validated });
    return NextResponse.json(manutencao, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
