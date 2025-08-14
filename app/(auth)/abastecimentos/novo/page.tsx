"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovoAbastecimentoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    vehicleId: "",
    liters: 0,
    price: 0,
    odometer: 0,
    station: "",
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
      await api.post("/abastecimentos", form);
      toast.success("Abastecimento cadastrado!");
      router.push("/abastecimentos");
    } catch {
      toast.error("Erro ao cadastrar abastecimento");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Novo Abastecimento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="vehicleId">ID Veículo</Label>
              <Input id="vehicleId" name="vehicleId" value={form.vehicleId} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="liters">Litros</Label>
              <Input id="liters" name="liters" type="number" value={form.liters} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="price">Preço</Label>
              <Input id="price" name="price" type="number" value={form.price} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="odometer">Odômetro</Label>
              <Input id="odometer" name="odometer" type="number" value={form.odometer} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="station">Posto</Label>
              <Input id="station" name="station" value={form.station} onChange={handleChange} required />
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
