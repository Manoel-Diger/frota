"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";
import Link from "next/link";

const tiposDespesa = [
  { value: "COMBUSTIVEL", label: "Combustível" },
  { value: "MANUTENCAO", label: "Manutenção" },
  { value: "PECAS", label: "Peças" },
  { value: "PNEUS", label: "Pneus" },
  { value: "OLEO", label: "Óleo" },
  { value: "FILTROS", label: "Filtros" },
  { value: "BORRACHARIA", label: "Borracharia" },
  { value: "IPVA", label: "IPVA" },
  { value: "SEGURO", label: "Seguro" },
  { value: "MULTA", label: "Multa/Infração" },
  { value: "EMPLACAMENTO", label: "Emplacamento" },
  { value: "OUTROS", label: "Outros" },
];

export default function NovaDespesaPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    vehicleId: "",
    type: "COMBUSTIVEL",
    value: "",
    date: "",
    description: "",
    documentUrl: ""
  });
  const [veiculos, setVeiculos] = useState<{ id: string; plate: string; model: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/veiculos").then(res => {
      setVeiculos(res.data.map((v: any) => ({ id: v.id, plate: v.plate, model: v.model })));
    });
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        value: Number(String(form.value).replace(",", ".")),
        date: form.date ? new Date(form.date) : new Date(),
      };
      await api.post("/despesas", payload);
      toast.success("Despesa cadastrada!");
      router.push("/despesas");
    } catch {
      toast.error("Erro ao cadastrar despesa");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Nova Despesa</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="vehicleId">Veículo</Label>
              <select
                id="vehicleId"
                name="vehicleId"
                value={form.vehicleId}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2"
              >
                <option value="">Selecione um veículo</option>
                {veiculos.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.plate} - {v.model}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="type">Tipo de Despesa</Label>
              <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                required
                className="w-full border rounded-md px-3 py-2"
              >
                {tiposDespesa.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="value">Valor (R$)</Label>
              <Input id="value" name="value" type="number" value={form.value} onChange={handleChange} required min={0} step="0.01" />
            </div>
            <div>
              <Label htmlFor="date">Data</Label>
              <Input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Input id="description" name="description" value={form.description} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="documentUrl">Comprovante (URL)</Label>
              <Input id="documentUrl" name="documentUrl" value={form.documentUrl} onChange={handleChange} />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Salvando..." : "Salvar"}</Button>
            <Button asChild variant="outline" className="ml-2">
              <Link href="/despesas">Cancelar</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
