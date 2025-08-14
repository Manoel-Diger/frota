"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "react-hot-toast";

export default function EditarMotoristaPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    api.get(`/motoristas/${id}`).then(res => {
      setForm({ ...res.data, cnhExpiry: res.data.cnhExpiry?.slice(0, 10) });
      setLoading(false);
    });
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.put(`/motoristas/${id}`, form);
      toast.success("Motorista atualizado!");
      router.push("/motoristas");
    } catch {
      toast.error("Erro ao atualizar motorista");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Editar Motorista</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Carregando...</p>
          ) : (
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
              <Button type="submit">Salvar</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
