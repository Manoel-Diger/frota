import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    // Buscar estatísticas principais
    const [
      totalVehicles,
      availableVehicles,
      totalDrivers,
      activeMaintenance,
      monthlyFuelCost,
      criticalAlerts,
      totalAbastecimentos
    ] = await Promise.all([
      prisma.vehicle.count(),
      prisma.vehicle.count({ where: { status: 'AVAILABLE' } }),
      prisma.driver.count({ where: { status: 'ACTIVE' } }),
      prisma.maintenanceOrder.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
      prisma.fuelLog.aggregate({
        where: {
          date: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          }
        },
  _sum: { total: true }
      }),
      prisma.alert.count({ where: { severity: 'CRITICAL', resolved: false } }),
      prisma.fuelLog.count(),
    ]);

    // Top 5 veículos com maior custo de abastecimento
    const topVeiculos = await prisma.fuelLog.groupBy({
      by: ['vehicleId'],
  _sum: { total: true },
  orderBy: { _sum: { total: 'desc' } },
      take: 5
    });
    const topVeiculosCusto = await Promise.all(topVeiculos.map(async (v) => {
      const veic = await prisma.vehicle.findUnique({ where: { id: v.vehicleId } });
  return { plate: veic?.plate || v.vehicleId, custo: v._sum?.total || 0 };
    }));

    // Manutenções vencendo (abertas e do tipo preventiva)
    const manutencoesVencendo = await prisma.maintenanceOrder.findMany({
      where: { status: 'OPEN', type: 'PREVENTIVE' },
      take: 5
    });

    return NextResponse.json({
      totalVeiculos: totalVehicles,
      availableVehicles,
      totalMotoristas: totalDrivers,
      totalManutencoes: activeMaintenance,
      totalAbastecimentos,
  custoMensalCombustivel: (monthlyFuelCost._sum?.total) || 0,
      criticalAlerts,
      topVeiculosCusto,
      manutencoesVencendo
    });
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error)
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
