"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  GripVertical,
  Image as ImageIcon,
  Upload,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { useBannerStore } from "@/store/banner-store";
import { Banner } from "@/types";

export default function AdminBannersPage() {
  const { banners, addBanner, updateBanner, deleteBanner } = useBannerStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    link: "",
    buttonText: "",
    isActive: true,
  });

  const handleOpenDialog = (banner?: Banner) => {
    if (banner) {
      setEditingBanner(banner);
      setFormData({
        title: banner.title,
        subtitle: banner.subtitle || "",
        image: banner.image,
        link: banner.link || "",
        buttonText: banner.buttonText || "",
        isActive: banner.isActive,
      });
    } else {
      setEditingBanner(null);
      setFormData({
        title: "",
        subtitle: "",
        image: "",
        link: "",
        buttonText: "",
        isActive: true,
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.image) {
      toast.error("Preencha título e imagem");
      return;
    }

    if (editingBanner) {
      updateBanner(editingBanner.id, {
        title: formData.title,
        subtitle: formData.subtitle,
        image: formData.image,
        link: formData.link,
        buttonText: formData.buttonText,
        isActive: formData.isActive,
      });
      toast.success("Banner atualizado!");
    } else {
      addBanner({
        title: formData.title,
        subtitle: formData.subtitle,
        image: formData.image,
        link: formData.link,
        buttonText: formData.buttonText,
        position: "HOME",
        order: banners.length + 1,
        isActive: formData.isActive,
      });
      toast.success("Banner criado!");
    }

    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteBanner(id);
    toast.success("Banner excluído!");
  };

  const toggleActive = (id: string, currentStatus: boolean) => {
    updateBanner(id, { isActive: !currentStatus });
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Banners</h1>
          <p className="text-muted-foreground">
            {banners.filter((b) => b.isActive).length} banners ativos
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger
            render={
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />
                Novo Banner
              </Button>
            }
          />
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingBanner ? "Editar Banner" : "Novo Banner"}
              </DialogTitle>
              <DialogDescription>
                {editingBanner
                  ? "Atualize as informações do banner"
                  : "Crie um novo banner para a página inicial"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Ex: Coleção Copa do Mundo 2026"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtítulo</Label>
                <Textarea
                  id="subtitle"
                  value={formData.subtitle}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      subtitle: e.target.value,
                    }))
                  }
                  placeholder="Ex: As novas camisas das seleções já chegaram!"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">URL da Imagem *</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, image: e.target.value }))
                  }
                  placeholder="https://exemplo.com/imagem.jpg"
                />
                <p className="text-xs text-muted-foreground">
                  Dimensões recomendadas: 1920x600 pixels
                </p>
              </div>
              {formData.image && formData.image.startsWith("http") && (
                <div className="relative w-full h-40 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={formData.image}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="link">Link (URL de destino)</Label>
                <Input
                  id="link"
                  value={formData.link}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, link: e.target.value }))
                  }
                  placeholder="/produtos?categoria=selecoes"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Ativo</p>
                  <p className="text-sm text-muted-foreground">
                    Exibir na página inicial
                  </p>
                </div>
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, isActive: checked }))
                  }
                />
              </div>
              <Button onClick={handleSubmit} className="w-full">
                {editingBanner ? "Salvar Alterações" : "Criar Banner"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Card */}
      <Card className="mb-6 bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <p className="text-sm text-blue-700">
            💡 Os banners são exibidos no carrossel da página inicial. Arraste
            para reordenar.
          </p>
        </CardContent>
      </Card>

      {/* Banners Grid */}
      <div className="grid gap-4">
        {banners.map((banner) => (
          <Card key={banner.id} className={banner.isActive ? "" : "opacity-60"}>
            <CardContent className="p-0">
              <div className="flex items-center gap-4 p-4">
                <GripVertical className="h-6 w-6 text-muted-foreground cursor-move flex-shrink-0" />

                <div className="relative w-40 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold line-clamp-1">{banner.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {banner.subtitle}
                  </p>
                  {banner.link && (
                    <p className="text-xs text-primary flex items-center gap-1 mt-1">
                      <ExternalLink className="h-3 w-3" />
                      {banner.link}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-right">
                    <Switch
                      checked={banner.isActive}
                      onCheckedChange={() =>
                        toggleActive(banner.id, banner.isActive)
                      }
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {banner.isActive ? "Ativo" : "Inativo"}
                    </p>
                  </div>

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
                        onClick={() => handleOpenDialog(banner)}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(banner.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {banners.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum banner cadastrado</p>
              <Button className="mt-4" onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeiro Banner
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
