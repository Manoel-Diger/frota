"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Expense {
  id: string;
  vehicleId: string;
  type: string;
  value: number;
  date: string;
  description?: string;
  documentUrl?: string;
}

interface VehicleMap {
  [id: string]: { plate: string; model: string };
}

export default function DespesasPage() {
  const [despesas, setDespesas] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [vehicleMap, setVehicleMap] = useState<VehicleMap>({});

  useEffect(() => {
    async function fetchAll() {
      const [despRes, veicRes] = await Promise.all([
        api.get("/despesas"),
        api.get("/veiculos")
      ]);
      setDespesas(despRes.data);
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
          <CardTitle>Despesas da Frota</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/despesas/nova">Nova Despesa</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : despesas.length === 0 ? (
            <p>Nenhuma despesa cadastrada.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Tipo</th>
                  <th className="text-left">Valor</th>
                  <th className="text-left">Data</th>
                  <th className="text-left">Descrição</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {despesas.map(d => (
                  <tr key={d.id} className="border-b">
                    <td>{vehicleMap[d.vehicleId]?.plate ? `${vehicleMap[d.vehicleId].plate} - ${vehicleMap[d.vehicleId].model}` : d.vehicleId}</td>
                    <td>{tipoDespesaLabel(d.type)}</td>
                    <td>R$ {d.value.toFixed(2)}</td>
                    <td>{new Date(d.date).toLocaleDateString('pt-BR')}</td>
                    <td>{d.description || '-'}</td>
                    <td>
                      {d.documentUrl && <a href={d.documentUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Comprovante</a>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function tipoDespesaLabel(tipo: string) {
  switch (tipo) {
    case 'COMBUSTIVEL': return 'Combustível';
    case 'MANUTENCAO': return 'Manutenção';
    case 'PECAS': return 'Peças';
    case 'PNEUS': return 'Pneus';
    case 'OLEO': return 'Óleo';
    case 'FILTROS': return 'Filtros';
    case 'BORRACHARIA': return 'Borracharia';
    case 'IPVA': return 'IPVA';
    case 'SEGURO': return 'Seguro';
    case 'MULTA': return 'Multa/Infração';
    case 'EMPLACAMENTO': return 'Emplacamento';
    case 'OUTROS': return 'Outros';
    default: return tipo;
  }
}
