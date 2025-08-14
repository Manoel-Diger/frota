"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovoVeiculoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    plate: "",
    brand: "",
    model: "",
    year: 2023,
    fuelType: "GASOLINE",
    capacity: 1,
    currentOdometer: 0,
    status: "ATIVO"
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setForm({
      ...form,
      [name]: type === "number" ? Number(value) : value
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/veiculos", form);
      toast.success("Veículo cadastrado!");
      router.push("/veiculos");
    } catch {
      toast.error("Erro ao cadastrar veículo");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Novo Veículo</CardTitle>
        </CardHeader>
        <CardContent>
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
              <Label htmlFor="fuelType">Combustível</Label>
              <select id="fuelType" name="fuelType" value={form.fuelType} onChange={handleChange} required className="w-full border rounded-md px-3 py-2">
                <option value="GASOLINE">Gasolina</option>
                <option value="ETHANOL">Etanol</option>
                <option value="DIESEL">Diesel</option>
                <option value="FLEX">Flex</option>
                <option value="ELECTRIC">Elétrico</option>
              </select>
            </div>
            <div>
              <Label htmlFor="capacity">Capacidade</Label>
              <Input id="capacity" name="capacity" type="number" value={form.capacity} onChange={handleChange} required min={1} />
            </div>
            <div>
              <Label htmlFor="currentOdometer">Odômetro Atual</Label>
              <Input id="currentOdometer" name="currentOdometer" type="number" value={form.currentOdometer} onChange={handleChange} required min={0} />
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Input id="status" name="status" value={form.status} onChange={handleChange} required />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Salvando..." : "Salvar"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
