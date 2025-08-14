"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  status: string;
}


export default function VeiculosPage() {
  // Filtros, busca e paginação
  const [veiculos, setVeiculos] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    setLoading(true);
    api.get("/veiculos", {
      params: {
        search,
        brand,
        status,
        page,
        pageSize,
      },
    }).then(res => {
      setVeiculos(res.data.items || res.data); // Suporte a API paginada ou não
      setTotalPages(res.data.totalPages || 1);
      setLoading(false);
    });
  }, [search, brand, status, page]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    // O useEffect já busca
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-4 flex justify-end">
        <Button asChild>
          <Link href="/dashboard">Tela Inicial</Link>
        </Button>
      </div>
      <Card>
        <CardHeader className="flex flex-col gap-2">
          <div className="flex items-center justify-between w-full">
            <CardTitle>Veículos</CardTitle>
            <Button asChild className="ml-auto">
              <Link href="/veiculos/novo">Novo Veículo</Link>
            </Button>
          </div>
          <form onSubmit={handleSearch} className="flex flex-wrap gap-2 mt-2">
            <input
              type="text"
              placeholder="Buscar por placa ou modelo"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border rounded px-2 py-1"
            />
            <input
              type="text"
              placeholder="Marca"
              value={brand}
              onChange={e => setBrand(e.target.value)}
              className="border rounded px-2 py-1"
            />
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="">Todos status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
              <option value="manutencao">Manutenção</option>
            </select>
            <Button type="submit">Filtrar</Button>
          </form>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : veiculos.length === 0 ? (
            <p>Nenhum veículo cadastrado.</p>
          ) : (
            <>
              <table className="min-w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left">Placa</th>
                    <th className="text-left">Marca</th>
                    <th className="text-left">Modelo</th>
                    <th className="text-left">Ano</th>
                    <th className="text-left">Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {veiculos.map(v => (
                    <tr key={v.id} className="border-b">
                      <td>{v.plate}</td>
                      <td>{v.brand}</td>
                      <td>{v.model}</td>
                      <td>{v.year}</td>
                      <td>{v.status}</td>
                      <td>
                        <Link href={`/veiculos/${v.id}`} className="text-blue-600 hover:underline">Editar</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex justify-between items-center mt-4">
                <span>Página {page} de {totalPages}</span>
                <div className="flex gap-2">
                  <Button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
                    Anterior
                  </Button>
                  <Button type="button" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                    Próxima
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
