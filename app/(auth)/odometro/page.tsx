"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface OdometerReading {
  id: string;
  vehicleId: string;
  value: number;
  date: string;
}

export default function OdometroPage() {
  const [leituras, setLeituras] = useState<OdometerReading[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/odometro").then(res => {
      setLeituras(res.data);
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
          <CardTitle>Leituras de Odômetro</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/odometro/nova">Nova Leitura</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : leituras.length === 0 ? (
            <p>Nenhuma leitura cadastrada.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Valor</th>
                  <th className="text-left">Data</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {leituras.map(l => (
                  <tr key={l.id} className="border-b">
                    <td>{l.vehicleId}</td>
                    <td>{l.value}</td>
                    <td>{new Date(l.date).toLocaleDateString('pt-BR')}</td>
                    <td>
                      <Link href={`/odometro/${l.id}`} className="text-blue-600 hover:underline">Editar</Link>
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
