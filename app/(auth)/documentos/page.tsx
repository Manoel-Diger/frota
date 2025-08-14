"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Document {
  id: string;
  vehicleId: string;
  name: string;
  type: string;
  expiresAt?: string;
  fileUrl?: string;
}

export default function DocumentosPage() {
  const [documentos, setDocumentos] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/documentos").then(res => {
      setDocumentos(res.data);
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
          <CardTitle>Documentos de Veículos</CardTitle>
          <Button asChild className="ml-auto">
            <Link href="/documentos/novo">Novo Documento</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : documentos.length === 0 ? (
            <p>Nenhum documento cadastrado.</p>
          ) : (
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left">Veículo</th>
                  <th className="text-left">Nome</th>
                  <th className="text-left">Tipo</th>
                  <th className="text-left">Vencimento</th>
                  <th className="text-left">Arquivo</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {documentos.map(d => (
                  <tr key={d.id} className="border-b">
                    <td>{d.vehicleId}</td>
                    <td>{d.name}</td>
                    <td>{d.type}</td>
                    <td>{d.expiresAt ? new Date(d.expiresAt).toLocaleDateString('pt-BR') : '-'}</td>
                    <td>{d.fileUrl ? <a href={d.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Ver</a> : '-'}</td>
                    <td>
                      <Link href={`/documentos/${d.id}`} className="text-blue-600 hover:underline">Editar</Link>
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
