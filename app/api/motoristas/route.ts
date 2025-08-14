import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { driverSchema } from '@/lib/schemas';

const prisma = new PrismaClient();

export async function GET() {
  const motoristas = await prisma.driver.findMany();
  return NextResponse.json(motoristas);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    // Converter cnhExpiry para Date se vier como string
    const payload = {
      ...data,
      cnhExpiry: data.cnhExpiry ? new Date(data.cnhExpiry) : undefined
    };
    const validated = driverSchema.parse(payload);
    const motorista = await prisma.driver.create({ data: validated });
    return NextResponse.json(motorista, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
