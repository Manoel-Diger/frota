"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface FuelLog {
  id: string;
  vehicleId: string;
  liters: number;
  price: number;
  odometer: number;
  station: string;
  date: string;
}

export default function AbastecimentosPage() {
  const [abastecimentos, setAbastecimentos] = useState<FuelLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/abastecimentos").then(res => {
      setAbastecimentos(res.data);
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
          <CardTitle>Abastecimentos</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/abastecimentos/novo">Novo Abastecimento</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : abastecimentos.length === 0 ? (
            <p>Nenhum abastecimento cadastrado.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Litros</th>
                  <th className="text-left">Preço</th>
                  <th className="text-left">Odômetro</th>
                  <th className="text-left">Posto</th>
                  <th className="text-left">Data</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {abastecimentos.map(a => (
                  <tr key={a.id} className="border-b">
                    <td>{a.vehicleId}</td>
                    <td>{a.liters}</td>
                    <td>R$ {a.price.toFixed(2)}</td>
                    <td>{a.odometer}</td>
                    <td>{a.station}</td>
                    <td>{new Date(a.date).toLocaleDateString('pt-BR')}</td>
                    <td>
                      <Link href={`/abastecimentos/${a.id}`} className="text-blue-600 hover:underline">Editar</Link>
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
