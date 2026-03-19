"use client";

import { useState } from "react";
import {
  Filter,
  SlidersHorizontal,
  Grid3X3,
  LayoutGrid,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/product-card";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/format";

// Mock products
const mockProducts: Product[] = [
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
    description: "Camisa oficial da Seleção Brasileira Copa 2026",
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
    id: "6",
    name: "Camisa Palmeiras I 26/27",
    slug: "camisa-palmeiras-i-26-27",
    description: "Camisa oficial do Palmeiras temporada 2026/2027",
    price: 289.9,
    categoryId: "1",
    team: "Palmeiras",
    league: "Brasileirão",
    season: "26/27",
    isActive: true,
    isFeatured: true,
    isNew: false,
    stock: 35,
    images: [
      {
        id: "6",
        productId: "6",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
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
    description: "Camisa oficial da Seleção Argentina Copa 2026",
    price: 359.9,
    categoryId: "2",
    team: "Argentina",
    league: "Seleção",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: false,
    stock: 45,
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
];

const categories = [
  { id: "1", name: "Clubes Brasileiros", count: 45 },
  { id: "2", name: "Seleções", count: 32 },
  { id: "3", name: "Clubes Europeus", count: 78 },
  { id: "4", name: "Retrô", count: 23 },
  { id: "5", name: "Personalizadas", count: 12 },
];

const sizes = ["PP", "P", "M", "G", "GG", "XG"];

export default function ProductsPage() {
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [gridCols, setGridCols] = useState(4);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId],
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setPriceRange([0, 500]);
  };

  const activeFiltersCount =
    selectedCategories.length +
    selectedSizes.length +
    (priceRange[0] > 0 || priceRange[1] < 500 ? 1 : 0);

  const filterContent = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">Categorias</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Checkbox
                  id={`cat-${category.id}`}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={() => toggleCategory(category.id)}
                />
                <Label
                  htmlFor={`cat-${category.id}`}
                  className="text-sm cursor-pointer"
                >
                  {category.name}
                </Label>
              </div>
              <span className="text-xs text-muted-foreground">
                ({category.count})
              </span>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-3">Faixa de Preço</h3>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(v) => {
              if (Array.isArray(v)) {
                setPriceRange([...v] as number[]);
              }
            }}
            min={0}
            max={500}
            step={10}
            className="mb-4"
          />
          <div className="flex items-center justify-between text-sm">
            <span>{formatCurrency(priceRange[0])}</span>
            <span>{formatCurrency(priceRange[1])}</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Sizes */}
      <div>
        <h3 className="font-semibold mb-3">Tamanhos</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <Button
              key={size}
              variant={selectedSizes.includes(size) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleSize(size)}
              className="w-12"
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          Limpar Filtros ({activeFiltersCount})
        </Button>
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Todos os Produtos</h1>
          <p className="text-muted-foreground mt-1">
            {mockProducts.length} produtos encontrados
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filtros
                  {activeFiltersCount > 0 && (
                    <Badge className="ml-2" variant="secondary">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              }
            />
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filtros</SheetTitle>
              </SheetHeader>
              <div className="mt-6">{filterContent}</div>
            </SheetContent>
          </Sheet>

          {/* Sort */}
          <Select
            value={sortBy}
            onValueChange={(v) => setSortBy(v || "relevance")}
          >
            <SelectTrigger className="w-45">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Relevância</SelectItem>
              <SelectItem value="price-asc">Menor preço</SelectItem>
              <SelectItem value="price-desc">Maior preço</SelectItem>
              <SelectItem value="newest">Mais recentes</SelectItem>
              <SelectItem value="bestseller">Mais vendidos</SelectItem>
            </SelectContent>
          </Select>

          {/* Grid Toggle */}
          <div className="hidden md:flex border rounded-lg">
            <Button
              variant={gridCols === 3 ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setGridCols(3)}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={gridCols === 4 ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setGridCols(4)}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm text-muted-foreground">Filtros ativos:</span>
          {selectedCategories.map((catId) => {
            const category = categories.find((c) => c.id === catId);
            return (
              <Badge key={catId} variant="secondary" className="gap-1">
                {category?.name}
                <button onClick={() => toggleCategory(catId)}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            );
          })}
          {selectedSizes.map((size) => (
            <Badge key={size} variant="secondary" className="gap-1">
              Tam: {size}
              <button onClick={() => toggleSize(size)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {(priceRange[0] > 0 || priceRange[1] < 500) && (
            <Badge variant="secondary" className="gap-1">
              {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
              <button onClick={() => setPriceRange([0, 500])}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <Button
            variant="link"
            size="sm"
            onClick={clearFilters}
            className="text-destructive"
          >
            Limpar todos
          </Button>
        </div>
      )}

      <div className="flex gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtros
            </h2>
            {filterContent}
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <div
            className={`grid gap-4 md:gap-6 ${
              gridCols === 3
                ? "grid-cols-2 md:grid-cols-3"
                : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            }`}
          >
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Carregar mais produtos
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
