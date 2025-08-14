import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Limpar banco existente
  await prisma.alert.deleteMany()
  await prisma.document.deleteMany()
  await prisma.odometerReading.deleteMany()
  await prisma.fuelLog.deleteMany()
  await prisma.maintenanceOrder.deleteMany()
  await prisma.assignment.deleteMany()
  await prisma.vehicle.deleteMany()
  await prisma.driver.deleteMany()
  await prisma.user.deleteMany()

  console.log('🗑️ Banco limpo')

  // Criar usuário administrador
  const adminPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.create({
    data: {
      name: 'Administrador',
      email: 'admin@frota.com',
      password: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  })

  // Criar usuário gestor
  const managerPassword = await bcrypt.hash('manager123', 12)
  const manager = await prisma.user.create({
    data: {
      name: 'João Silva',
      email: 'joao@frota.com',
      password: managerPassword,
      role: 'MANAGER',
      status: 'ACTIVE',
    },
  })

  // Criar usuário motorista
  const driverPassword = await bcrypt.hash('driver123', 12)
  const driver = await prisma.user.create({
    data: {
      name: 'Pedro Santos',
      email: 'pedro@frota.com',
      password: driverPassword,
      role: 'DRIVER',
      status: 'ACTIVE',
    },
  })

  console.log('👥 Usuários criados')

  // Criar motoristas
  const driver1 = await prisma.driver.create({
    data: {
      name: 'Carlos Oliveira',
      documentId: '12345678901',
      cnhNumber: '12345678901',
      cnhCategory: 'B',
      cnhExpiry: new Date('2025-12-31'),
      phone: '(11) 99999-9999',
      email: 'carlos@email.com',
      status: 'ACTIVE',
    },
  })

  const driver2 = await prisma.driver.create({
    data: {
      name: 'Maria Silva',
      documentId: '98765432100',
      cnhNumber: '98765432100',
      cnhCategory: 'B',
      cnhExpiry: new Date('2026-06-30'),
      phone: '(11) 88888-8888',
      email: 'maria@email.com',
      status: 'ACTIVE',
    },
  })

  console.log('🚗 Motoristas criados')

  // Criar veículos
  const vehicle1 = await prisma.vehicle.create({
    data: {
      plate: 'ABC-1234',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2020,
      fuelType: 'FLEX',
      capacity: 5,
      status: 'AVAILABLE',
      currentOdometer: 45000,
      renavam: '12345678901',
      chassi: '9BWZZZ377VT004251',
    },
  })

  const vehicle2 = await prisma.vehicle.create({
    data: {
      plate: 'XYZ-5678',
      brand: 'Ford',
      model: 'Ranger',
      year: 2021,
      fuelType: 'DIESEL',
      capacity: 2,
      status: 'AVAILABLE',
      currentOdometer: 32000,
      renavam: '98765432100',
      chassi: '1FTEX1CV8KFA12345',
    },
  })

  const vehicle3 = await prisma.vehicle.create({
    data: {
      plate: 'DEF-9012',
      brand: 'Volkswagen',
      model: 'Golf',
      year: 2019,
      fuelType: 'GASOLINE',
      capacity: 5,
      status: 'MAINTENANCE',
      currentOdometer: 68000,
      renavam: '11223344556',
      chassi: '3VWLL7AJ5DM123456',
    },
  })

  console.log('🚙 Veículos criados')

  // Criar manutenções
  const maintenance1 = await prisma.maintenanceOrder.create({
    data: {
      vehicleId: vehicle3.id,
      type: 'PREVENTIVE',
      status: 'OPEN',
      odometerAtService: 68000,
      costParts: 0,
      costLabor: 0,
      notes: 'Troca de óleo e filtros',
    },
  })

  console.log('🔧 Manutenções criadas')

  // Criar abastecimentos
  const fuelLog1 = await prisma.fuelLog.create({
    data: {
      vehicleId: vehicle1.id,
      driverId: driver1.id,
      date: new Date(),
      station: 'Posto Ipiranga',
      liters: 45.5,
      pricePerLiter: 5.89,
      total: 268.00,
      odometer: 45000,
      filledToFull: true,
    },
  })

  const fuelLog2 = await prisma.fuelLog.create({
    data: {
      vehicleId: vehicle2.id,
      driverId: driver2.id,
      date: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 dia atrás
      station: 'Posto Shell',
      liters: 60.0,
      pricePerLiter: 4.99,
      total: 299.40,
      odometer: 32000,
      filledToFull: true,
    },
  })

  console.log('⛽ Abastecimentos criados')

  // Criar leituras de odômetro
  await prisma.odometerReading.create({
    data: {
      vehicleId: vehicle1.id,
      userId: driver1.id,
      date: new Date(),
      reading: 45000,
    },
  })

  await prisma.odometerReading.create({
    data: {
      vehicleId: vehicle2.id,
      userId: driver2.id,
      date: new Date(),
      reading: 32000,
    },
  })

  console.log('📊 Leituras de odômetro criadas')

  // Criar documentos
  await prisma.document.create({
    data: {
      vehicleId: vehicle1.id,
      type: 'LICENSING',
      number: '2024-001',
      issueDate: new Date('2024-01-01'),
      dueDate: new Date('2025-01-01'),
    },
  })

  await prisma.document.create({
    data: {
      vehicleId: vehicle1.id,
      type: 'INSURANCE',
      number: 'SEG-2024-001',
      issueDate: new Date('2024-01-01'),
      dueDate: new Date('2025-01-01'),
    },
  })

  console.log('📄 Documentos criados')

  // Criar alertas
  await prisma.alert.create({
    data: {
      vehicleId: vehicle3.id,
      type: 'MAINTENANCE_DUE',
      message: 'Veículo em manutenção preventiva',
      severity: 'MEDIUM',
      resolved: false,
    },
  })

  console.log('🚨 Alertas criados')

  console.log('✅ Seed concluído com sucesso!')
  console.log('')
  console.log('📋 Credenciais de acesso:')
  console.log('👑 Admin: admin@frota.com / admin123')
  console.log('👨‍💼 Gestor: joao@frota.com / manager123')
  console.log('🚗 Motorista: pedro@frota.com / driver123')
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
