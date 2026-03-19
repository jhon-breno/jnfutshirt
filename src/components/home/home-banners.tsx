"use client";

import { useBannerStore } from "@/store/banner-store";
import { HeroBanner } from "@/components/home/hero-banner";

export function HomeBanners() {
  const { banners } = useBannerStore();

  // Filtrar apenas banners ativos e da posição HOME
  const activeBanners = banners
    .filter((b) => b.isActive && b.position === "HOME")
    .sort((a, b) => a.order - b.order);

  return <HeroBanner banners={activeBanners} />;
}
