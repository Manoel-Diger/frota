"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Assignment {
  id: string;
  vehicleId: string;
  driverId: string;
  startAt: string;
  endAt?: string;
  notes?: string;
}

export default function AlocacoesPage() {
  const [alocacoes, setAlocacoes] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/alocacoes").then(res => {
      setAlocacoes(res.data);
      setLoading(false);
    });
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
          <CardTitle>Alocações de Veículo</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/alocacoes/nova">Nova Alocação</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : alocacoes.length === 0 ? (
            <p>Nenhuma alocação cadastrada.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Motorista</th>
                  <th className="text-left">Início</th>
                  <th className="text-left">Fim</th>
                  <th className="text-left">Observações</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {alocacoes.map(a => (
                  <tr key={a.id} className="border-b">
                    <td>{a.vehicleId}</td>
                    <td>{a.driverId}</td>
                    <td>{new Date(a.startAt).toLocaleDateString('pt-BR')}</td>
                    <td>{a.endAt ? new Date(a.endAt).toLocaleDateString('pt-BR') : '-'}</td>
                    <td>{a.notes || '-'}</td>
                    <td>
                      <Link href={`/alocacoes/${a.id}`} className="text-blue-600 hover:underline">Editar</Link>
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
