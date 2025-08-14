import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const documentos = await prisma.document.findMany();
  return NextResponse.json(documentos);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    // Adicione validação conforme necessário
    const documento = await prisma.document.create({ data });
    return NextResponse.json(documento, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
