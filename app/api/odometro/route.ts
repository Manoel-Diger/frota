import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const leituras = await prisma.odometerReading.findMany();
  return NextResponse.json(leituras);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    // Adicione validação conforme necessário
    const leitura = await prisma.odometerReading.create({ data });
    return NextResponse.json(leitura, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
