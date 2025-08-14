import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const abastecimentos = await prisma.fuelLog.findMany();
  return NextResponse.json(abastecimentos);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    // Adicione validação conforme necessário
    const abastecimento = await prisma.fuelLog.create({ data });
    return NextResponse.json(abastecimento, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
