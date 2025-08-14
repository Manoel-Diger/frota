import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const alocacoes = await prisma.assignment.findMany();
  return NextResponse.json(alocacoes);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    // Adicione validação conforme necessário
    const alocacao = await prisma.assignment.create({ data });
    return NextResponse.json(alocacao, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
