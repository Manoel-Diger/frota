"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Alert {
  id: string;
  vehicleId?: string;
  severity: string;
  message: string;
  resolved: boolean;
  createdAt: string;
}

export default function AlertasPage() {
  const [alertas, setAlertas] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/alertas").then(res => {
      setAlertas(res.data);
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
          <CardTitle>Alertas do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : alertas.length === 0 ? (
            <p>Nenhum alerta crítico no momento.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Severidade</th>
                  <th className="text-left">Mensagem</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Data</th>
                </tr>
              </thead>
              <tbody>
                {alertas.map(a => (
                  <tr key={a.id} className="border-b">
                    <td>{a.vehicleId || '-'}</td>
                    <td>{a.severity}</td>
                    <td>{a.message}</td>
                    <td>{a.resolved ? 'Resolvido' : 'Pendente'}</td>
                    <td>{new Date(a.createdAt).toLocaleDateString('pt-BR')}</td>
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
