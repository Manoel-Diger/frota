"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function EditarLeituraOdometroPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    vehicleId: "",
    value: 0,
    date: ""
  });

  useEffect(() => {
    api.get(`/odometro/${id}`).then(res => {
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
      await api.put(`/odometro/${id}`, form);
      toast.success("Leitura atualizada!");
      router.push("/odometro");
    } catch {
      toast.error("Erro ao atualizar leitura");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Editar Leitura de Odômetro</CardTitle>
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
                <Label htmlFor="value">Valor</Label>
                <Input id="value" name="value" type="number" value={form.value} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="date">Data</Label>
                <Input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />
              </div>
              <Button type="submit">Salvar</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
