import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'
import { registerSchema } from '@/lib/schemas'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validar dados de entrada
    const validatedData = registerSchema.parse(body)
    
    // Verificar se o email já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (existingUser) {
      return NextResponse.json(
        { message: 'Email já cadastrado' },
        { status: 409 }
      )
    }

    // Criptografar senha
    const hashedPassword = await bcrypt.hash(validatedData.password, 12)
    
    // Criar usuário
    const user = await prisma.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        password: hashedPassword,
        role: validatedData.role,
        status: 'ACTIVE',
      },
    })

    // Retornar dados do usuário (sem senha)
    const { password, ...userWithoutPassword } = user
    
    return NextResponse.json({
      message: 'Usuário criado com sucesso',
      user: userWithoutPassword,
    }, { status: 201 })
  } catch (error) {
    console.error('Erro no registro:', error)
    
    if (error instanceof Error) {
      return NextResponse.json(
        { message: error.message },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
