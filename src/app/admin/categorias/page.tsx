"use client";

import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  GripVertical,
  Tags,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

// Mock categories data
const mockCategories = [
  {
    id: "1",
    name: "Seleções",
    slug: "selecoes",
    productCount: 25,
    active: true,
    order: 1,
  },
  {
    id: "2",
    name: "Brasileirão",
    slug: "brasileirao",
    productCount: 32,
    active: true,
    order: 2,
  },
  {
    id: "3",
    name: "Europa",
    slug: "europa",
    productCount: 45,
    active: true,
    order: 3,
  },
  {
    id: "4",
    name: "Retrô",
    slug: "retro",
    productCount: 18,
    active: true,
    order: 4,
  },
  {
    id: "5",
    name: "Infantil",
    slug: "infantil",
    productCount: 12,
    active: false,
    order: 5,
  },
];

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(mockCategories);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<
    (typeof mockCategories)[0] | null
  >(null);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    active: true,
  });

  const handleOpenDialog = (category?: (typeof mockCategories)[0]) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        slug: category.slug,
        active: category.active,
      });
    } else {
      setEditingCategory(null);
      setFormData({ name: "", slug: "", active: true });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error("Preencha o nome da categoria");
      return;
    }

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id
            ? {
                ...c,
                name: formData.name,
                slug: formData.slug,
                active: formData.active,
              }
            : c,
        ),
      );
      toast.success("Categoria atualizada!");
    } else {
      const newCategory = {
        id: String(Date.now()),
        name: formData.name,
        slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-"),
        productCount: 0,
        active: formData.active,
        order: categories.length + 1,
      };
      setCategories((prev) => [...prev, newCategory]);
      toast.success("Categoria criada!");
    }

    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success("Categoria excluída!");
  };

  const toggleActive = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    );
  };

  const updateName = (value: string) => {
    const slug = value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setFormData((prev) => ({ ...prev, name: value, slug }));
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Categorias</h1>
          <p className="text-muted-foreground">
            {categories.length} categorias cadastradas
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger
            render={
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />
                Nova Categoria
              </Button>
            }
          />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? "Editar Categoria" : "Nova Categoria"}
              </DialogTitle>
              <DialogDescription>
                {editingCategory
                  ? "Atualize os dados da categoria"
                  : "Crie uma nova categoria de produtos"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome da Categoria *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => updateName(e.target.value)}
                  placeholder="Ex: Seleções"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug (URL)</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, slug: e.target.value }))
                  }
                  placeholder="selecoes"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Ativa</p>
                  <p className="text-sm text-muted-foreground">
                    Visível na loja
                  </p>
                </div>
                <Switch
                  checked={formData.active}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, active: checked }))
                  }
                />
              </div>
              <Button onClick={handleSubmit} className="w-full">
                {editingCategory ? "Salvar Alterações" : "Criar Categoria"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Categories List */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="w-10 p-4"></th>
                  <th className="text-left p-4 font-medium">Categoria</th>
                  <th className="text-left p-4 font-medium hidden sm:table-cell">
                    Slug
                  </th>
                  <th className="text-left p-4 font-medium">Produtos</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-right p-4 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b hover:bg-muted/30">
                    <td className="p-4">
                      <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Tags className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-medium">{category.name}</span>
                      </div>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <code className="text-sm text-muted-foreground">
                        {category.slug}
                      </code>
                    </td>
                    <td className="p-4">
                      <span className="text-muted-foreground">
                        {category.productCount}
                      </span>
                    </td>
                    <td className="p-4">
                      <Switch
                        checked={category.active}
                        onCheckedChange={() => toggleActive(category.id)}
                      />
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          }
                        />
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleOpenDialog(category)}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(category.id)}
                            disabled={category.productCount > 0}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {categories.length === 0 && (
              <div className="p-12 text-center">
                <Tags className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhuma categoria cadastrada
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
