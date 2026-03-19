"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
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
import { Product, Category } from "@/types";
import { formatCurrency } from "@/lib/format";

// Mock categories
const mockCategories: Record<string, Category> = {
  "clubes-brasileiros": {
    id: "1",
    name: "Clubes Brasileiros",
    slug: "clubes-brasileiros",
    description: "Camisas dos maiores clubes do Brasil",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop",
    isActive: true,
  },
  selecoes: {
    id: "2",
    name: "Seleções",
    slug: "selecoes",
    description: "Camisas das seleções de todo o mundo",
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=400&h=400&fit=crop",
    isActive: true,
  },
  "clubes-europeus": {
    id: "3",
    name: "Clubes Europeus",
    slug: "clubes-europeus",
    description: "Camisas dos maiores clubes da Europa",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=400&fit=crop",
    isActive: true,
  },
  retro: {
    id: "4",
    name: "Retrô",
    slug: "retro",
    description: "Camisas históricas e clássicas",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&h=400&fit=crop",
    isActive: true,
  },
  personalizadas: {
    id: "5",
    name: "Personalizadas",
    slug: "personalizadas",
    description: "Camisas com seu nome e número",
    image:
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=400&h=400&fit=crop",
    isActive: true,
  },
};

// Mock products por categoria
const allProducts: Product[] = [
  // Clubes Brasileiros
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
  // Seleções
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
  // Clubes Europeus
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
  // Retrô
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
  // Personalizadas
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

const teams = [
  "Flamengo",
  "Corinthians",
  "Palmeiras",
  "São Paulo",
  "Grêmio",
  "Brasil",
  "Argentina",
  "Real Madrid",
  "Barcelona",
  "Manchester City",
  "Liverpool",
];

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const category = mockCategories[slug];

  const [sortBy, setSortBy] = useState("relevance");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [showPromo, setShowPromo] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filtrar produtos pela categoria
  const categoryProducts = useMemo(() => {
    if (!category) return [];
    return allProducts.filter((p) => p.categoryId === category.id);
  }, [category]);

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];

    // Filtro por preço
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    );

    // Filtro por times
    if (selectedTeams.length > 0) {
      result = result.filter((p) => p.team && selectedTeams.includes(p.team));
    }

    // Filtro por novos
    if (showNew) {
      result = result.filter((p) => p.isNew);
    }

    // Filtro por promoção
    if (showPromo) {
      result = result.filter(
        (p) => p.originalPrice && p.originalPrice > p.price,
      );
    }

    // Ordenação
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
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [categoryProducts, sortBy, priceRange, selectedTeams, showNew, showPromo]);

  const toggleTeam = (team: string) => {
    setSelectedTeams((prev) =>
      prev.includes(team) ? prev.filter((t) => t !== team) : [...prev, team],
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 500]);
    setSelectedTeams([]);
    setShowNew(false);
    setShowPromo(false);
  };

  const activeFiltersCount =
    (priceRange[0] > 0 || priceRange[1] < 500 ? 1 : 0) +
    selectedTeams.length +
    (showNew ? 1 : 0) +
    (showPromo ? 1 : 0);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Categoria não encontrada</h1>
        <p className="text-muted-foreground">
          A categoria que você procura não existe.
        </p>
      </div>
    );
  }

  const filterContent = (
    <div className="space-y-6">
      {/* Preço */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Faixa de Preço</Label>
        <Slider
          value={priceRange}
          onValueChange={(v) => setPriceRange(v || [0, 500])}
          max={500}
          step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{formatCurrency(priceRange[0])}</span>
          <span>{formatCurrency(priceRange[1])}</span>
        </div>
      </div>

      <Separator />

      {/* Times */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Times</Label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {teams.map((team) => (
            <div key={team} className="flex items-center space-x-2">
              <Checkbox
                id={team}
                checked={selectedTeams.includes(team)}
                onCheckedChange={() => toggleTeam(team)}
              />
              <label htmlFor={team} className="text-sm cursor-pointer flex-1">
                {team}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Outros */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="new"
            checked={showNew}
            onCheckedChange={(checked) => setShowNew(!!checked)}
          />
          <label htmlFor="new" className="text-sm cursor-pointer">
            Apenas novidades
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="promo"
            checked={showPromo}
            onCheckedChange={(checked) => setShowPromo(!!checked)}
          />
          <label htmlFor="promo" className="text-sm cursor-pointer">
            Apenas promoções
          </label>
        </div>
      </div>

      {activeFiltersCount > 0 && (
        <>
          <Separator />
          <Button variant="outline" className="w-full" onClick={clearFilters}>
            <X className="h-4 w-4 mr-2" />
            Limpar filtros ({activeFiltersCount})
          </Button>
        </>
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
        <p className="text-muted-foreground">{category.description}</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          {/* Mobile Filter Button */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger
              render={(props) => (
                <Button variant="outline" className="lg:hidden" {...props}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                  {activeFiltersCount > 0 && (
                    <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              )}
            />
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle className="flex items-center">
                  <SlidersHorizontal className="h-5 w-5 mr-2" />
                  Filtros
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                {filterContent}
              </div>
            </SheetContent>
          </Sheet>

          <span className="text-sm text-muted-foreground">
            {filteredProducts.length} produto(s)
          </span>
        </div>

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

      {/* Main Content */}
      <div className="flex gap-8">
        {/* Desktop Filters */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 border rounded-lg p-4">
            <h3 className="font-semibold mb-4 flex items-center">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filtros
            </h3>
            {filterContent}
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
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
              <p className="text-muted-foreground mb-4">
                Nenhum produto encontrado com os filtros selecionados.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
