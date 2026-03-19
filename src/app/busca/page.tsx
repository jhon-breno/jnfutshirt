"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Grid3X3, LayoutGrid, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/products/product-card";
import { Product } from "@/types";

// Mock products - todos os produtos para busca
const allProducts: Product[] = [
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
    id: "11",
    name: "Camisa Grêmio I 26/27",
    slug: "camisa-gremio-i-26-27",
    description: "Camisa oficial do Grêmio temporada 2026/2027",
    price: 269.9,
    categoryId: "1",
    team: "Grêmio",
    league: "Brasileirão",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: false,
    stock: 30,
    images: [
      {
        id: "11",
        productId: "11",
        url: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=600&fit=crop",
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
    id: "15",
    name: "Camisa Brasil 1970 Retrô",
    slug: "camisa-brasil-1970-retro",
    description: "Camisa retrô da Seleção Brasileira tricampeã de 1970",
    price: 249.9,
    categoryId: "4",
    team: "Brasil",
    league: "Seleção",
    season: "1970",
    isActive: true,
    isFeatured: true,
    isNew: false,
    stock: 20,
    images: [
      {
        id: "15",
        productId: "15",
        url: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
  {
    id: "16",
    name: "Camisa Flamengo 1981 Retrô",
    slug: "camisa-flamengo-1981-retro",
    description: "Camisa retrô do Flamengo campeão mundial de 1981",
    price: 229.9,
    categoryId: "4",
    team: "Flamengo",
    league: "Brasileirão",
    season: "1981",
    isActive: true,
    isFeatured: true,
    isNew: false,
    stock: 15,
    images: [
      {
        id: "16",
        productId: "16",
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=600&fit=crop",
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
  {
    id: "18",
    name: "Camisa Personalizada Básica",
    slug: "camisa-personalizada-basica",
    description: "Camisa personalizada com seu nome e número - Linha Básica",
    price: 149.9,
    categoryId: "5",
    team: "Personalizada",
    league: "Personalizada",
    season: "26/27",
    isActive: true,
    isFeatured: false,
    isNew: false,
    stock: 200,
    images: [
      {
        id: "18",
        productId: "18",
        url: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600&h=600&fit=crop",
        isPrimary: true,
        order: 0,
      },
    ],
  },
];

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("relevance");
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  const queryFromUrl = searchParams.get("q") || "";
  
  useEffect(() => {
    if (queryFromUrl !== searchQuery) {
      setSearchQuery(queryFromUrl);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryFromUrl]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const result = allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.team?.toLowerCase().includes(query) ||
        p.league?.toLowerCase().includes(query),
    );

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
      case "relevance":
      default:
        // Ordenar por relevância (correspondência exata primeiro)
        result.sort((a, b) => {
          const aNameMatch = a.name.toLowerCase().includes(query) ? 1 : 0;
          const bNameMatch = b.name.toLowerCase().includes(query) ? 1 : 0;
          return bNameMatch - aNameMatch;
        });
        break;
    }

    return result;
  }, [searchQuery, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Atualizar URL com query
    const url = new URL(window.location.href);
    url.searchParams.set("q", searchQuery);
    window.history.pushState({}, "", url);
  };

  const clearSearch = () => {
    setSearchQuery("");
    const url = new URL(window.location.href);
    url.searchParams.delete("q");
    window.history.pushState({}, "", url);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Search className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Buscar</h1>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Digite o nome do time, seleção ou produto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            {searchQuery && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                onClick={clearSearch}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Button type="submit">
            <Search className="h-4 w-4 mr-2" />
            Buscar
          </Button>
        </form>
      </div>

      {/* Results */}
      {searchQuery.trim() ? (
        <>
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="text-sm text-muted-foreground">
              {filteredProducts.length} resultado(s) para &quot;{searchQuery}
              &quot;
            </span>

            <div className="flex items-center gap-2">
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
          {filteredProducts.length > 0 ? (
            <div
              className={`grid gap-4 ${
                gridCols === 3
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">
                Nenhum resultado encontrado
              </h2>
              <p className="text-muted-foreground mb-4">
                Não encontramos produtos para &quot;{searchQuery}&quot;
              </p>
              <Button variant="outline" onClick={clearSearch}>
                Limpar busca
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">
            O que você está procurando?
          </h2>
          <p className="text-muted-foreground">
            Digite o nome do time, seleção ou produto para encontrar a camisa
            perfeita.
          </p>

          {/* Sugestões */}
          <div className="mt-8">
            <p className="text-sm text-muted-foreground mb-4">
              Buscas populares:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Flamengo",
                "Brasil",
                "Real Madrid",
                "Barcelona",
                "Argentina",
                "Retrô",
              ].map((term) => (
                <Button
                  key={term}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery(term);
                    const url = new URL(window.location.href);
                    url.searchParams.set("q", term);
                    window.history.pushState({}, "", url);
                  }}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BuscaPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-muted rounded mb-4"></div>
            <div className="h-10 w-full max-w-xl bg-muted rounded"></div>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
