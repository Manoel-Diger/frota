"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function EditarVeiculoPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    plate: "",
    brand: "",
    model: "",
    year: 2023,
    status: "ATIVO"
  });

  useEffect(() => {
    api.get(`/veiculos/${id}`).then(res => {
      setForm(res.data);
      setLoading(false);
    });
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.put(`/veiculos/${id}`, form);
      toast.success("Veículo atualizado!");
      router.push("/veiculos");
    } catch {
      toast.error("Erro ao atualizar veículo");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Editar Veículo</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="plate">Placa</Label>
                <Input id="plate" name="plate" value={form.plate} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="brand">Marca</Label>
                <Input id="brand" name="brand" value={form.brand} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="model">Modelo</Label>
                <Input id="model" name="model" value={form.model} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="year">Ano</Label>
                <Input id="year" name="year" type="number" value={form.year} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Input id="status" name="status" value={form.status} onChange={handleChange} required />
              </div>
              <Button type="submit">Salvar</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
