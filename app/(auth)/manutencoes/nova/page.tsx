"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovaManutencaoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    vehicleId: "",
    type: "PREVENTIVE",
    status: "OPEN",
    odometerAtService: "",
    costParts: "",
    costLabor: "",
    notes: ""
  });
  const [veiculos, setVeiculos] = useState<{ id: string; plate: string; model: string }[]>([]);
  useEffect(() => {
    async function fetchVeiculos() {
      try {
        const res = await api.get("/veiculos");
        setVeiculos(res.data.map((v: any) => ({ id: v.id, plate: v.plate, model: v.model })));
      } catch {
        setVeiculos([]);
      }
    }
    fetchVeiculos();
  }, []);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      // Garantir tipos corretos
      const payload = {
        ...form,
        odometerAtService: form.odometerAtService === "" ? undefined : Number(form.odometerAtService),
        costParts: form.costParts === "" ? 0 : Number(String(form.costParts).replace(",", ".")),
        costLabor: form.costLabor === "" ? 0 : Number(String(form.costLabor).replace(",", ".")),
      };
      await api.post("/manutencoes", payload);
      toast.success("Manutenção cadastrada!");
      router.push("/manutencoes");
    } catch {
      toast.error("Erro ao cadastrar manutenção");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Nova Manutenção</CardTitle>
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
              <Label htmlFor="type">Tipo</Label>
              <select id="type" name="type" value={form.type} onChange={handleChange} required className="w-full border rounded-md px-3 py-2">
                <option value="PREVENTIVE">Preventiva</option>
                <option value="CORRECTIVE">Corretiva</option>
              </select>
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <select id="status" name="status" value={form.status} onChange={handleChange} required className="w-full border rounded-md px-3 py-2">
                <option value="OPEN">Aberta</option>
                <option value="IN_PROGRESS">Em andamento</option>
                <option value="CLOSED">Finalizada</option>
              </select>
            </div>
            <div>
              <Label htmlFor="odometerAtService">Odômetro no Serviço</Label>
              <Input
                id="odometerAtService"
                name="odometerAtService"
                type="number"
                value={form.odometerAtService}
                onChange={handleChange}
                placeholder=""
                min={0}
                required
              />
            </div>
            <div>
              <Label htmlFor="costParts">Custo Peças</Label>
              <Input id="costParts" name="costParts" type="text" value={form.costParts} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="costLabor">Custo Mão de Obra</Label>
              <Input id="costLabor" name="costLabor" type="text" value={form.costLabor} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="notes">Observações</Label>
              <Input id="notes" name="notes" value={form.notes} onChange={handleChange} />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Salvando..." : "Salvar"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
