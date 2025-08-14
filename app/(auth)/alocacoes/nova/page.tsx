"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovaAlocacaoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    vehicleId: "",
    driverId: "",
    startAt: "",
    endAt: "",
    notes: ""
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/alocacoes", form);
      toast.success("Alocação cadastrada!");
      router.push("/alocacoes");
    } catch {
      toast.error("Erro ao cadastrar alocação");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Nova Alocação</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="vehicleId">ID Veículo</Label>
              <Input id="vehicleId" name="vehicleId" value={form.vehicleId} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="driverId">ID Motorista</Label>
              <Input id="driverId" name="driverId" value={form.driverId} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="startAt">Início</Label>
              <Input id="startAt" name="startAt" type="date" value={form.startAt} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="endAt">Fim</Label>
              <Input id="endAt" name="endAt" type="date" value={form.endAt} onChange={handleChange} />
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
