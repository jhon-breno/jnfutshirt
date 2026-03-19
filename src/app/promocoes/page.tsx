"use client";

import { useState, useMemo } from "react";
import { Percent, Grid3X3, LayoutGrid, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/product-card";
import { Product } from "@/types";

// Mock products - apenas com desconto
const promoProducts: Product[] = [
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
    id: "3",
    name: "Camisa Real Madrid I 26/27",
    slug: "camisa-real-madrid-i-26-27",
    description: "Camisa oficial do Real Madrid temporada 2026/2027",
    price: 399.9,
    originalPrice: 449.9,
    categoryId: "3",
    team: "Real Madrid",
    league: "La Liga",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: false,
    stock: 30,
    images: [
      {
        id: "3",
        productId: "3",
        url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=600&fit=crop",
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
    id: "19",
    name: "Camisa Inter de Milão I 26/27",
    slug: "camisa-inter-de-milao-i-26-27",
    description: "Camisa oficial do Inter de Milão temporada 2026/2027",
    price: 359.9,
    originalPrice: 429.9,
    categoryId: "3",
    team: "Inter de Milão",
    league: "Serie A",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: false,
    stock: 25,
    images: [
      {
        id: "19",
        productId: "19",
        url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "20",
    name: "Camisa Juventus I 26/27",
    slug: "camisa-juventus-i-26-27",
    description: "Camisa oficial da Juventus temporada 2026/2027",
    price: 369.9,
    originalPrice: 419.9,
    categoryId: "3",
    team: "Juventus",
    league: "Serie A",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: false,
    stock: 30,
    images: [
      {
        id: "20",
        productId: "20",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "21",
    name: "Camisa Bayern de Munique I 26/27",
    slug: "camisa-bayern-munique-i-26-27",
    description: "Camisa oficial do Bayern de Munique temporada 2026/2027",
    price: 389.9,
    originalPrice: 459.9,
    categoryId: "3",
    team: "Bayern de Munique",
    league: "Bundesliga",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: false,
    stock: 22,
    images: [
      {
        id: "21",
        productId: "21",
        url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "22",
    name: "Camisa PSG I 26/27",
    slug: "camisa-psg-i-26-27",
    description: "Camisa oficial do Paris Saint-Germain temporada 2026/2027",
    price: 379.9,
    originalPrice: 449.9,
    categoryId: "3",
    team: "PSG",
    league: "Ligue 1",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: false,
    stock: 28,
    images: [
      {
        id: "22",
        productId: "22",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
];

export default function PromocoesPage() {
  const [sortBy, setSortBy] = useState("discount");
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const sortedProducts = useMemo(() => {
    const result = [...promoProducts];

    switch (sortBy) {
      case "discount":
        result.sort((a, b) => {
          const discountA = a.originalPrice
            ? ((a.originalPrice - a.price) / a.originalPrice) * 100
            : 0;
          const discountB = b.originalPrice
            ? ((b.originalPrice - b.price) / b.originalPrice) * 100
            : 0;
          return discountB - discountA;
        });
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [sortBy]);



  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Percent className="h-8 w-8 text-red-500" />
          <h1 className="text-3xl font-bold">Promoções</h1>
        </div>
        <p className="text-muted-foreground">
          Aproveite os melhores descontos em camisas de futebol! Ofertas por
          tempo limitado.
        </p>
      </div>

      {/* Banner */}
      <div className="relative rounded-xl overflow-hidden mb-8 bg-gradient-to-r from-red-600 to-orange-500 text-white p-8">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Timer className="h-6 w-6" />
            <span className="text-sm font-medium">
              OFERTAS POR TEMPO LIMITADO
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-2">Até 40% OFF</h2>
          <p className="text-red-100 mb-4">
            Em camisas selecionadas da temporada 26/27
          </p>
          <div className="flex gap-2">
            <Badge
              variant="secondary"
              className="bg-white text-red-600 hover:bg-white/90"
            >
              {promoProducts.length} produtos em oferta
            </Badge>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-8xl font-black opacity-20">
          %
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <span className="text-sm text-muted-foreground">
          {sortedProducts.length} produto(s) em promoção
        </span>

        <div className="flex items-center gap-2">
          <Select
            value={sortBy}
            onValueChange={(v) => setSortBy(v || "discount")}
          >
            <SelectTrigger className="w-45">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="discount">Maior desconto</SelectItem>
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
