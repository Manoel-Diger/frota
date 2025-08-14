import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { vehicleSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function GET() {
  const veiculos = await prisma.vehicle.findMany();
  return NextResponse.json(veiculos);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const validated = vehicleSchema.parse(data);
    const veiculo = await prisma.vehicle.create({ data: validated });
    return NextResponse.json(veiculo, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
