"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovaLeituraOdometroPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    vehicleId: "",
    value: 0,
    date: ""
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/odometro", form);
      toast.success("Leitura cadastrada!");
      router.push("/odometro");
    } catch {
      toast.error("Erro ao cadastrar leitura");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Nova Leitura de Odômetro</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="vehicleId">ID Veículo</Label>
              <Input id="vehicleId" name="vehicleId" value={form.vehicleId} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="value">Valor</Label>
              <Input id="value" name="value" type="number" value={form.value} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="date">Data</Label>
              <Input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Salvando..." : "Salvar"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
