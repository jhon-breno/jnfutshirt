"use client";

import { useState, useMemo } from "react";
import { Sparkles, Grid3X3, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/products/product-card";
import { Product } from "@/types";

// Mock products - apenas novidades
const newProducts: Product[] = [
  {
    id: "1",
    name: "Camisa Flamengo I 26/27",
    slug: "camisa-flamengo-i-26-27",
    description: "Camisa oficial do Flamengo temporada 2026/2027",
    price: 299.9,
    originalPrice: 349.9,
    categoryId: "1",
    team: "Flamengo",
    league: "Brasileirão",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 50,
    images: [
      {
        id: "1",
        productId: "1",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "2",
    name: "Camisa Brasil I 26/27",
    slug: "camisa-brasil-i-26-27",
    description: "Camisa oficial da Seleção Brasileira Copa do Mundo 2026",
    price: 349.9,
    categoryId: "2",
    team: "Brasil",
    league: "Seleção",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 100,
    images: [
      {
        id: "2",
        productId: "2",
        url: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "4",
    name: "Camisa Barcelona II 26/27",
    slug: "camisa-barcelona-ii-26-27",
    description: "Camisa reserva do Barcelona temporada 2026/2027",
    price: 389.9,
    categoryId: "3",
    team: "Barcelona",
    league: "La Liga",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 25,
    images: [
      {
        id: "4",
        productId: "4",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "5",
    name: "Camisa Corinthians I 26/27",
    slug: "camisa-corinthians-i-26-27",
    description: "Camisa oficial do Corinthians temporada 2026/2027",
    price: 279.9,
    originalPrice: 319.9,
    categoryId: "1",
    team: "Corinthians",
    league: "Brasileirão",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: true,
    stock: 40,
    images: [
      {
        id: "5",
        productId: "5",
        url: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "7",
    name: "Camisa Manchester City I 26/27",
    slug: "camisa-manchester-city-i-26-27",
    description: "Camisa oficial do Manchester City temporada 2026/2027",
    price: 419.9,
    originalPrice: 479.9,
    categoryId: "3",
    team: "Manchester City",
    league: "Premier League",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 20,
    images: [
      {
        id: "7",
        productId: "7",
        url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "8",
    name: "Camisa Argentina I 26/27",
    slug: "camisa-argentina-i-26-27",
    description: "Camisa oficial da Seleção Argentina Copa do Mundo 2026",
    price: 329.9,
    categoryId: "2",
    team: "Argentina",
    league: "Seleção",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 60,
    images: [
      {
        id: "8",
        productId: "8",
        url: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "10",
    name: "Camisa São Paulo I 26/27",
    slug: "camisa-sao-paulo-i-26-27",
    description: "Camisa oficial do São Paulo temporada 2026/2027",
    price: 279.9,
    categoryId: "1",
    team: "São Paulo",
    league: "Brasileirão",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: true,
    stock: 45,
    images: [
      {
        id: "10",
        productId: "10",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "12",
    name: "Camisa Alemanha I 26/27",
    slug: "camisa-alemanha-i-26-27",
    description: "Camisa oficial da Seleção Alemã Copa do Mundo 2026",
    price: 339.9,
    categoryId: "2",
    team: "Alemanha",
    league: "Seleção",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: true,
    stock: 40,
    images: [
      {
        id: "12",
        productId: "12",
        url: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "13",
    name: "Camisa França I 26/27",
    slug: "camisa-franca-i-26-27",
    description: "Camisa oficial da Seleção Francesa Copa do Mundo 2026",
    price: 349.9,
    categoryId: "2",
    team: "França",
    league: "Seleção",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 50,
    images: [
      {
        id: "13",
        productId: "13",
        url: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "14",
    name: "Camisa Liverpool I 26/27",
    slug: "camisa-liverpool-i-26-27",
    description: "Camisa oficial do Liverpool temporada 2026/2027",
    price: 399.9,
    categoryId: "3",
    team: "Liverpool",
    league: "Premier League",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: true,
    stock: 35,
    images: [
      {
        id: "14",
        productId: "14",
        url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "17",
    name: "Camisa Personalizada Premium",
    slug: "camisa-personalizada-premium",
    description:
      "Camisa personalizada com seu nome e número - Qualidade Premium",
    price: 199.9,
    categoryId: "5",
    team: "Personalizada",
    league: "Personalizada",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: true,
    stock: 100,
    images: [
      {
        id: "17",
        productId: "17",
        url: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
];

export default function LancamentosPage() {
  const [sortBy, setSortBy] = useState("newest");
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const sortedProducts = useMemo(() => {
    const result = [...newProducts];

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        // Já está ordenado por mais novos
        break;
    }

    return result;
  }, [sortBy]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-bold">Lançamentos</h1>
        </div>
        <p className="text-muted-foreground">
          As camisas mais novas da temporada 26/27 já estão disponíveis! Confira
          os últimos lançamentos para a Copa do Mundo 2026.
        </p>
      </div>

      {/* Banner */}
      <div className="relative rounded-xl overflow-hidden mb-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Copa do Mundo 2026</h2>
          <p className="text-blue-100 mb-4">
            Garanta já a camisa da sua seleção favorita para torcer na maior
            competição do mundo!
          </p>
          <Button variant="secondary">Ver Seleções</Button>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-blue-500/50 to-transparent" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <span className="text-sm text-muted-foreground">
          {sortedProducts.length} produto(s)
        </span>

        <div className="flex items-center gap-2">
          <Select
            value={sortBy}
            onValueChange={(v) => setSortBy(v || "newest")}
          >
            <SelectTrigger className="w-45">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Mais novos</SelectItem>
              <SelectItem value="price-asc">Menor preço</SelectItem>
              <SelectItem value="price-desc">Maior preço</SelectItem>
              <SelectItem value="name">Nome A-Z</SelectItem>
            </SelectContent>
          </Select>

          <div className="hidden sm:flex items-center border rounded-md">
            <Button
              variant={gridCols === 3 ? "secondary" : "ghost"}
              size="icon"
              className="rounded-r-none"
              onClick={() => setGridCols(3)}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={gridCols === 4 ? "secondary" : "ghost"}
              size="icon"
              className="rounded-l-none"
              onClick={() => setGridCols(4)}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div
        className={`grid gap-4 ${
          gridCols === 3
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        }`}
      >
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
