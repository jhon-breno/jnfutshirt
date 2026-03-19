"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, Plus, Trash2, GripVertical } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function NewProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    category: "",
    price: "",
    originalPrice: "",
    sku: "",
    active: true,
    featured: false,
    isNew: true,
  });

  const [variants, setVariants] = useState([
    { id: 1, size: "P", stock: "", price: "" },
    { id: 2, size: "M", stock: "", price: "" },
    { id: 3, size: "G", stock: "", price: "" },
    { id: 4, size: "GG", stock: "", price: "" },
  ]);

  const [customizations, setCustomizations] = useState([
    { id: 1, name: "Nome na Camisa", price: "25.00", active: true },
    { id: 2, name: "Número", price: "15.00", active: true },
  ]);

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // Auto-generate slug from name
      if (field === "name" && typeof value === "string") {
        updated.slug = value
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      }
      return updated;
    });
  };

  const updateVariant = (id: number, field: string, value: string) => {
    setVariants((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
    );
  };

  const addVariant = () => {
    const newId = Math.max(...variants.map((v) => v.id)) + 1;
    setVariants((prev) => [
      ...prev,
      { id: newId, size: "", stock: "", price: "" },
    ]);
  };

  const removeVariant = (id: number) => {
    setVariants((prev) => prev.filter((v) => v.id !== id));
  };

  const updateCustomization = (
    id: number,
    field: string,
    value: string | boolean,
  ) => {
    setCustomizations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    );
  };

  const addCustomization = () => {
    const newId = Math.max(...customizations.map((c) => c.id)) + 1;
    setCustomizations((prev) => [
      ...prev,
      { id: newId, name: "", price: "", active: true },
    ]);
  };

  const removeCustomization = (id: number) => {
    setCustomizations((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Produto criado com sucesso!");
      router.push("/admin/produtos");
    } catch {
      toast.error("Erro ao criar produto");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/produtos"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Novo Produto</h1>
          <p className="text-muted-foreground">
            Cadastre um novo produto na loja
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informações Básicas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Produto *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateFormData("name", e.target.value)}
                    placeholder="Ex: Camisa Brasil 26/27 - Torcedor"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (URL)</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => updateFormData("slug", e.target.value)}
                    placeholder="camisa-brasil-26-27-torcedor"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      updateFormData("description", e.target.value)
                    }
                    placeholder="Descreva o produto em detalhes..."
                    className="min-h-32"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoria *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        updateFormData("category", value || "")
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="selecoes">Seleções</SelectItem>
                        <SelectItem value="brasileirao">Brasileirão</SelectItem>
                        <SelectItem value="europa">Europa</SelectItem>
                        <SelectItem value="retro">Retrô</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={formData.sku}
                      onChange={(e) => updateFormData("sku", e.target.value)}
                      placeholder="BRA-2627-TOR"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Images */}
            <Card>
              <CardHeader>
                <CardTitle>Imagens</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Arraste e solte imagens aqui ou clique para selecionar
                  </p>
                  <Button variant="outline" type="button">
                    Selecionar Imagens
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    PNG, JPG ou WEBP. Máximo 5MB por imagem.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Variants */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Variantes (Tamanhos)</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  type="button"
                  onClick={addVariant}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {variants.map((variant) => (
                    <div key={variant.id} className="flex items-center gap-3">
                      <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                      <Input
                        value={variant.size}
                        onChange={(e) =>
                          updateVariant(variant.id, "size", e.target.value)
                        }
                        placeholder="Tamanho"
                        className="w-24"
                      />
                      <Input
                        type="number"
                        value={variant.stock}
                        onChange={(e) =>
                          updateVariant(variant.id, "stock", e.target.value)
                        }
                        placeholder="Estoque"
                        className="w-24"
                      />
                      <Input
                        type="number"
                        step="0.01"
                        value={variant.price}
                        onChange={(e) =>
                          updateVariant(variant.id, "price", e.target.value)
                        }
                        placeholder="Preço (opcional)"
                        className="flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        type="button"
                        onClick={() => removeVariant(variant.id)}
                        disabled={variants.length <= 1}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Customizations */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Personalizações</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  type="button"
                  onClick={addCustomization}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {customizations.map((customization) => (
                    <div
                      key={customization.id}
                      className="flex items-center gap-3"
                    >
                      <Switch
                        checked={customization.active}
                        onCheckedChange={(checked) =>
                          updateCustomization(
                            customization.id,
                            "active",
                            checked,
                          )
                        }
                      />
                      <Input
                        value={customization.name}
                        onChange={(e) =>
                          updateCustomization(
                            customization.id,
                            "name",
                            e.target.value,
                          )
                        }
                        placeholder="Nome da personalização"
                        className="flex-1"
                      />
                      <div className="relative w-32">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          R$
                        </span>
                        <Input
                          type="number"
                          step="0.01"
                          value={customization.price}
                          onChange={(e) =>
                            updateCustomization(
                              customization.id,
                              "price",
                              e.target.value,
                            )
                          }
                          placeholder="0.00"
                          className="pl-10"
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        type="button"
                        onClick={() => removeCustomization(customization.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle>Preços</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Preço de Venda *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      R$
                    </span>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => updateFormData("price", e.target.value)}
                      placeholder="0.00"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="originalPrice">
                    Preço Original (Riscado)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      R$
                    </span>
                    <Input
                      id="originalPrice"
                      type="number"
                      step="0.01"
                      value={formData.originalPrice}
                      onChange={(e) =>
                        updateFormData("originalPrice", e.target.value)
                      }
                      placeholder="0.00"
                      className="pl-10"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Deixe em branco se não houver desconto
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Status */}
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Produto Ativo</p>
                    <p className="text-sm text-muted-foreground">
                      Visível na loja
                    </p>
                  </div>
                  <Switch
                    checked={formData.active}
                    onCheckedChange={(checked) =>
                      updateFormData("active", checked)
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Destaque</p>
                    <p className="text-sm text-muted-foreground">
                      Exibir na home
                    </p>
                  </div>
                  <Switch
                    checked={formData.featured}
                    onCheckedChange={(checked) =>
                      updateFormData("featured", checked)
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Novidade</p>
                    <p className="text-sm text-muted-foreground">
                      Badge "Novo"
                    </p>
                  </div>
                  <Switch
                    checked={formData.isNew}
                    onCheckedChange={(checked) =>
                      updateFormData("isNew", checked)
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? "Salvando..." : "Salvar Produto"}
              </Button>
              <Link
                href="/admin/produtos"
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full",
                })}
              >
                Cancelar
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
