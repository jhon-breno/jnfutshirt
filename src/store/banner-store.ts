import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Banner } from "@/types";

interface BannerStore {
  banners: Banner[];
  addBanner: (banner: Omit<Banner, "id">) => void;
  updateBanner: (id: string, data: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  reorderBanners: (banners: Banner[]) => void;
}

const defaultBanners: Banner[] = [
  {
    id: "1",
    title: "Nova Coleção 26/27",
    subtitle: "As camisas mais desejadas da temporada já chegaram!",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&h=800&fit=crop",
    mobileImage:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
    link: "/lancamentos",
    buttonText: "Ver Lançamentos",
    position: "HOME",
    order: 1,
    isActive: true,
  },
  {
    id: "2",
    title: "Promoção de Verão",
    subtitle: "Até 40% OFF em camisas selecionadas",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1920&h=800&fit=crop",
    mobileImage:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=600&fit=crop",
    link: "/promocoes",
    buttonText: "Aproveitar",
    position: "HOME",
    order: 2,
    isActive: true,
  },
  {
    id: "3",
    title: "Seleção Brasileira",
    subtitle: "Vista a camisa do hexa!",
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=1920&h=800&fit=crop",
    mobileImage:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&h=600&fit=crop",
    link: "/categoria/selecoes",
    buttonText: "Comprar Agora",
    position: "HOME",
    order: 3,
    isActive: true,
  },
];

export const useBannerStore = create<BannerStore>()(
  persist(
    (set) => ({
      banners: defaultBanners,

      addBanner: (bannerData) => {
        const newBanner: Banner = {
          ...bannerData,
          id: crypto.randomUUID(),
        };
        set((state) => ({
          banners: [...state.banners, newBanner],
        }));
      },

      updateBanner: (id, data) => {
        set((state) => ({
          banners: state.banners.map((banner) =>
            banner.id === id ? { ...banner, ...data } : banner,
          ),
        }));
      },

      deleteBanner: (id) => {
        set((state) => ({
          banners: state.banners.filter((banner) => banner.id !== id),
        }));
      },

      reorderBanners: (banners) => {
        set({ banners });
      },
    }),
    {
      name: "jnfutshirt-banners",
    },
  ),
);
