"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface DashboardData {
  totalVeiculos: number;
  totalMotoristas: number;
  totalManutencoes: number;
  totalAbastecimentos: number;
  custoMensalCombustivel: number;
  topVeiculosCusto: { plate: string; custo: number }[];
  manutencoesVencendo: { id: string; vehicleId: string; type: string; status: string; openedAt: string }[];
}

interface VehicleMap {
  [id: string]: { plate: string; model: string };
}

export default function RelatoriosPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [vehicleMap, setVehicleMap] = useState<VehicleMap>({});

  useEffect(() => {
    async function fetchAll() {
      const [statsRes, veicRes] = await Promise.all([
        api.get("/dashboard/stats"),
        api.get("/veiculos")
      ]);
      setData(statsRes.data);
      const vMap: VehicleMap = {};
      veicRes.data.forEach((v: any) => {
        vMap[v.id] = { plate: v.plate, model: v.model };
      });
      setVehicleMap(vMap);
      setLoading(false);
    }
    fetchAll();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-4 flex justify-end">
        <Button asChild>
          <Link href="/dashboard">Tela Inicial</Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Relatórios e Dashboards</CardTitle>
        </CardHeader>
        <CardContent>
          {loading || !data ? (
            <p>Carregando...</p>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded">
                  <div className="text-xs text-gray-500">Total de Veículos</div>
                  <div className="text-2xl font-bold">{data.totalVeiculos}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded">
                  <div className="text-xs text-gray-500">Total de Motoristas</div>
                  <div className="text-2xl font-bold">{data.totalMotoristas}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded">
                  <div className="text-xs text-gray-500">Manutenções</div>
                  <div className="text-2xl font-bold">{data.totalManutencoes}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded">
                  <div className="text-xs text-gray-500">Abastecimentos</div>
                  <div className="text-2xl font-bold">{data.totalAbastecimentos}</div>
                </div>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <div className="font-semibold mb-2">Custo Mensal de Combustível</div>
                <div className="text-2xl text-blue-700 font-bold">R$ {data.custoMensalCombustivel.toFixed(2)}</div>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <div className="font-semibold mb-2">Top 5 Veículos com Maior Custo</div>
                <ul className="list-disc ml-6">
                  {data.topVeiculosCusto.map((v, i) => (
                    <li key={i}>{v.plate} - R$ {v.custo.toFixed(2)}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <div className="font-semibold mb-2">Manutenções Vencendo</div>
                <ul className="list-disc ml-6">
                  {data.manutencoesVencendo.map((m) => (
                    <li key={m.id}>
                      Veículo: {vehicleMap[m.vehicleId]?.plate ? `${vehicleMap[m.vehicleId].plate} - ${vehicleMap[m.vehicleId].model}` : m.vehicleId}
                      {" | Tipo: "}
                      {m.type === 'PREVENTIVE' ? 'Preventiva' : m.type === 'CORRECTIVE' ? 'Corretiva' : m.type}
                      {" | Status: "}
                      {m.status === 'OPEN' ? 'Aberta' : m.status === 'IN_PROGRESS' ? 'Em andamento' : m.status === 'CLOSED' ? 'Finalizada' : m.status}
                      {" | Aberta em: "}
                      {new Date(m.openedAt).toLocaleDateString('pt-BR')}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
