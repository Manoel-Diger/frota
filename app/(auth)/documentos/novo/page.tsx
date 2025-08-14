"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovoDocumentoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    vehicleId: "",
    name: "",
    type: "",
    expiresAt: "",
    fileUrl: ""
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/documentos", form);
      toast.success("Documento cadastrado!");
      router.push("/documentos");
    } catch {
      toast.error("Erro ao cadastrar documento");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Novo Documento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="vehicleId">ID Veículo</Label>
              <Input id="vehicleId" name="vehicleId" value={form.vehicleId} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="name">Nome</Label>
              <Input id="name" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="type">Tipo</Label>
              <Input id="type" name="type" value={form.type} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="expiresAt">Vencimento</Label>
              <Input id="expiresAt" name="expiresAt" type="date" value={form.expiresAt} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="fileUrl">URL do Arquivo</Label>
              <Input id="fileUrl" name="fileUrl" value={form.fileUrl} onChange={handleChange} />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Salvando..." : "Salvar"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
