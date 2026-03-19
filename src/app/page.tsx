import { HeroBanner } from "@/components/home/hero-banner";
import { HomeBanners } from "@/components/home/home-banners";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { BenefitsSection } from "@/components/home/benefits-section";
import { Category, Product } from "@/types";

// Dados mock para categorias e produtos
const mockCategories: Category[] = [
  {
    id: "1",
    name: "Clubes Brasileiros",
    slug: "clubes-brasileiros",
    description: "Camisas dos maiores clubes do Brasil",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "2",
    name: "Seleções",
    slug: "selecoes",
    description: "Camisas das seleções de todo o mundo",
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=400&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "3",
    name: "Clubes Europeus",
    slug: "clubes-europeus",
    description: "Camisas dos maiores clubes da Europa",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "4",
    name: "Retrô",
    slug: "retro",
    description: "Camisas históricas e clássicas",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "5",
    name: "Personalizadas",
    slug: "personalizadas",
    description: "Camisas com seu nome e número",
    image:
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=400&h=400&fit=crop",
    isActive: true,
  },
];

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

const newProducts = mockProducts.filter((p) => p.isNew);
const featuredProducts = mockProducts.filter((p) => p.isFeatured);

export default function HomePage() {
  return (
    <>
      {/* Hero Banner */}
      <HomeBanners />

      {/* Benefits */}
      <BenefitsSection />

      {/* Categories */}
      <CategoriesSection categories={mockCategories} />

      {/* Featured Products */}
      <FeaturedProducts
        products={featuredProducts}
        title="Destaques"
        subtitle="Os mais pedidos pelos nossos clientes"
        viewAllLink="/produtos?destaque=true"
      />

      {/* New Products */}
      <FeaturedProducts
        products={newProducts}
        title="Lançamentos"
        subtitle="Recém chegados na loja"
        viewAllLink="/lancamentos"
      />

      {/* Promo Banner */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-green-600 to-green-800 p-8 md:p-12">
            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Personalize sua camisa!
              </h2>
              <p className="text-white/90 mb-6">
                Adicione seu nome, número ou patches exclusivos. Deixe sua
                camisa ainda mais especial!
              </p>
              <a
                href="/categoria/personalizadas"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-white text-green-700 hover:bg-white/90 h-10 px-6 transition-colors"
              >
                Personalizar Agora
              </a>
            </div>
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="currentColor"
                  className="text-white"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
