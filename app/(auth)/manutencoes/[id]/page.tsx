"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function EditarManutencaoPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    vehicleId: "",
    type: "PREVENTIVE",
    status: "OPEN",
    costParts: 0,
    costLabor: 0,
    notes: ""
  });

  useEffect(() => {
    api.get(`/manutencoes/${id}`).then(res => {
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
      await api.put(`/manutencoes/${id}`, form);
      toast.success("Manutenção atualizada!");
      router.push("/manutencoes");
    } catch {
      toast.error("Erro ao atualizar manutenção");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Editar Manutenção</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="vehicleId">ID Veículo</Label>
                <Input id="vehicleId" name="vehicleId" value={form.vehicleId} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="type">Tipo</Label>
                <Input id="type" name="type" value={form.type} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Input id="status" name="status" value={form.status} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="costParts">Custo Peças</Label>
                <Input id="costParts" name="costParts" type="number" value={form.costParts} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="costLabor">Custo Mão de Obra</Label>
                <Input id="costLabor" name="costLabor" type="number" value={form.costLabor} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="notes">Observações</Label>
                <Input id="notes" name="notes" value={form.notes} onChange={handleChange} />
              </div>
              <Button type="submit">Salvar</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
