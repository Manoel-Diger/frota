"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function NovoMotoristaPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    documentId: "",
    cnhNumber: "",
    cnhCategory: "",
    cnhExpiry: "",
    phone: "",
    email: "",
    status: "ATIVO"
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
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
      // Enviar cnhExpiry como string ISO (YYYY-MM-DD)
      const payload = {
        ...form,
        cnhNumber: form.cnhNumber.padStart(11, '0'),
        cnhExpiry: form.cnhExpiry ? form.cnhExpiry : undefined
      };
      await api.post("/motoristas", payload);
      toast.success("Motorista cadastrado!");
      router.push("/motoristas");
    } catch {
      toast.error("Erro ao cadastrar motorista");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Novo Motorista</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Nome</Label>
              <Input id="name" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="documentId">CPF</Label>
              <Input id="documentId" name="documentId" value={form.documentId} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="cnhNumber">CNH</Label>
              <Input id="cnhNumber" name="cnhNumber" value={form.cnhNumber} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="cnhCategory">Categoria</Label>
              <Input id="cnhCategory" name="cnhCategory" value={form.cnhCategory} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="cnhExpiry">Validade CNH</Label>
              <Input id="cnhExpiry" name="cnhExpiry" type="date" value={form.cnhExpiry} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="phone">Telefone</Label>
              <Input id="phone" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <Button type="submit" disabled={loading}>{loading ? "Salvando..." : "Salvar"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
