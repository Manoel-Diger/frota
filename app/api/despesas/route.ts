import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const despesas = await prisma.expense.findMany();
  return NextResponse.json(despesas);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    // Adicione validação conforme necessário
    const despesa = await prisma.expense.create({ data });
    return NextResponse.json(despesa, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
