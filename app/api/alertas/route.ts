import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const alertas = await prisma.alert.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50
  });
  return NextResponse.json(alertas);
}
