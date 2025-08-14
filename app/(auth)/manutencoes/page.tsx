"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Maintenance {
  id: string;
  vehicleId: string;
  type: string;
  status: string;
  openedAt: string;
  closedAt?: string;
  costParts: number;
  costLabor: number;
}

interface VehicleMap {
  [id: string]: { plate: string; model: string };
}

export default function ManutencoesPage() {
  const [manutencoes, setManutencoes] = useState<Maintenance[]>([]);
  const [loading, setLoading] = useState(true);
  const [vehicleMap, setVehicleMap] = useState<VehicleMap>({});

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [manRes, vehRes] = await Promise.all([
        api.get("/manutencoes"),
        api.get("/veiculos")
      ]);
      setManutencoes(manRes.data);
      const vMap: VehicleMap = {};
      vehRes.data.forEach((v: any) => {
        vMap[v.id] = { plate: v.plate, model: v.model };
      });
      setVehicleMap(vMap);
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Manutenções</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/manutencoes/nova">Nova Manutenção</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : manutencoes.length === 0 ? (
            <p>Nenhuma manutenção cadastrada.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Tipo</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Abertura</th>
                  <th className="text-left">Fechamento</th>
                  <th className="text-left">Custo Peças</th>
                  <th className="text-left">Custo Mão de Obra</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {manutencoes.map(m => (
                  <tr key={m.id} className="border-b">
                    <td>{vehicleMap[m.vehicleId]?.plate ? `${vehicleMap[m.vehicleId].plate} - ${vehicleMap[m.vehicleId].model}` : m.vehicleId}</td>
                    <td>{m.type === 'PREVENTIVE' ? 'Preventiva' : m.type === 'CORRECTIVE' ? 'Corretiva' : m.type}</td>
                    <td>{
                      m.status === 'OPEN' ? 'Aberta'
                      : m.status === 'IN_PROGRESS' ? 'Em andamento'
                      : m.status === 'CLOSED' ? 'Finalizada'
                      : m.status
                    }</td>
                    <td>{new Date(m.openedAt).toLocaleDateString('pt-BR')}</td>
                    <td>{m.closedAt ? new Date(m.closedAt).toLocaleDateString('pt-BR') : '-'}</td>
                    <td>R$ {m.costParts.toFixed(2)}</td>
                    <td>R$ {m.costLabor.toFixed(2)}</td>
                    <td>
                      <Link href={`/manutencoes/${m.id}`} className="text-blue-600 hover:underline">Editar</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
      <div className="mt-4 flex justify-end">
        <Button asChild>
          <Link href="/dashboard">Tela Inicial</Link>
        </Button>
      </div>
    </div>
  );
}
