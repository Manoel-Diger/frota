"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Driver {
  id: string;
  name: string;
  documentId: string;
  cnhNumber: string;
  cnhCategory: string;
  cnhExpiry: string;
  phone: string;
  email: string;
  status: string;
}

export default function MotoristasPage() {
  const [motoristas, setMotoristas] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/motoristas").then(res => {
      setMotoristas(res.data);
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
          <CardTitle>Motoristas</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/motoristas/novo">Novo Motorista</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : motoristas.length === 0 ? (
            <p>Nenhum motorista cadastrado.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Nome</th>
                  <th className="text-left">CPF</th>
                  <th className="text-left">CNH</th>
                  <th className="text-left">Categoria</th>
                  <th className="text-left">Validade</th>
                  <th className="text-left">Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {motoristas.map(m => (
                  <tr key={m.id} className="border-b">
                    <td>{m.name}</td>
                    <td>{m.documentId}</td>
                    <td>{m.cnhNumber}</td>
                    <td>{m.cnhCategory}</td>
                    <td>{new Date(m.cnhExpiry).toLocaleDateString('pt-BR')}</td>
                    <td>{m.status}</td>
                    <td>
                      <Link href={`/motoristas/${m.id}`} className="text-blue-600 hover:underline">Editar</Link>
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
