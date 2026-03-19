"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Package,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

// Mock products data
const mockProducts = [
  {
    id: "1",
    name: "Camisa Brasil 26/27 - Torcedor",
    slug: "camisa-brasil-26-27-torcedor",
    category: "Seleções",
    price: 189.9,
    originalPrice: 229.9,
    stock: 45,
    status: "active",
    image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?w=200",
  },
  {
    id: "2",
    name: "Camisa Flamengo 26/27 - Home",
    slug: "camisa-flamengo-26-27-home",
    category: "Brasileirão",
    price: 149.9,
    originalPrice: null,
    stock: 32,
    status: "active",
    image: "https://images.unsplash.com/photo-1577212017308-80329d267394?w=200",
  },
  {
    id: "3",
    name: "Camisa Real Madrid 26/27",
    slug: "camisa-real-madrid-26-27",
    category: "Europa",
    price: 189.9,
    originalPrice: null,
    stock: 28,
    status: "active",
    image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?w=200",
  },
  {
    id: "4",
    name: "Camisa Barcelona 26/27",
    slug: "camisa-barcelona-26-27",
    category: "Europa",
    price: 179.9,
    originalPrice: 199.9,
    stock: 5,
    status: "low_stock",
    image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=200",
  },
  {
    id: "5",
    name: "Camisa Argentina 26/27",
    slug: "camisa-argentina-26-27",
    category: "Seleções",
    price: 179.9,
    originalPrice: null,
    stock: 0,
    status: "out_of_stock",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200",
  },
];

export default function AdminProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    low_stock: "bg-yellow-100 text-yellow-700",
    out_of_stock: "bg-red-100 text-red-700",
    inactive: "bg-gray-100 text-gray-700",
  };

  const statusLabels: Record<string, string> = {
    active: "Ativo",
    low_stock: "Estoque Baixo",
    out_of_stock: "Sem Estoque",
    inactive: "Inativo",
  };

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;
    const matchesStatus =
      statusFilter === "all" || product.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleDelete = (_id: string) => {
    toast.success("Produto excluído com sucesso!");
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Produtos</h1>
          <p className="text-muted-foreground">
            {mockProducts.length} produtos cadastrados
          </p>
        </div>
        <Link href="/admin/produtos/novo" className={buttonVariants()}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Produto
        </Link>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar produtos..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select
              value={categoryFilter}
              onValueChange={(v) => setCategoryFilter(v || "all")}
            >
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="Seleções">Seleções</SelectItem>
                <SelectItem value="Brasileirão">Brasileirão</SelectItem>
                <SelectItem value="Europa">Europa</SelectItem>
                <SelectItem value="Retrô">Retrô</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v || "all")}
            >
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="low_stock">Estoque Baixo</SelectItem>
                <SelectItem value="out_of_stock">Sem Estoque</SelectItem>
                <SelectItem value="inactive">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-medium">Produto</th>
                  <th className="text-left p-4 font-medium hidden md:table-cell">
                    Categoria
                  </th>
                  <th className="text-left p-4 font-medium">Preço</th>
                  <th className="text-left p-4 font-medium hidden sm:table-cell">
                    Estoque
                  </th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-right p-4 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-muted/30">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium line-clamp-1">
                            {product.name}
                          </p>
                          <p className="text-sm text-muted-foreground md:hidden">
                            {product.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <span className="text-muted-foreground">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium">
                          {formatCurrency(product.price)}
                        </p>
                        {product.originalPrice && (
                          <p className="text-sm text-muted-foreground line-through">
                            {formatCurrency(product.originalPrice)}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <span
                        className={
                          product.stock === 0
                            ? "text-red-600 font-medium"
                            : product.stock <= 5
                              ? "text-yellow-600 font-medium"
                              : ""
                        }
                      >
                        {product.stock} un.
                      </span>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant="secondary"
                        className={statusColors[product.status]}
                      >
                        {statusLabels[product.status]}
                      </Badge>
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
                          <DropdownMenuItem>
                            <Link
                              href={`/produto/${product.slug}`}
                              className="flex items-center w-full"
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Visualizar
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Link
                              href={`/admin/produtos/${product.id}`}
                              className="flex items-center w-full"
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Editar
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(product.id)}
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

            {filteredProducts.length === 0 && (
              <div className="p-12 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhum produto encontrado
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
