"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { buttonVariants } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import { Banner } from "@/types";

interface HeroBannerProps {
  banners: Banner[];
}

export function HeroBanner({ banners }: HeroBannerProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  );

  if (banners.length === 0) {
    return (
      <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] bg-gradient-to-r from-green-600 to-green-800 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">JN FutShirt</h1>
          <p className="text-lg md:text-xl mb-6">
            As melhores camisas de futebol você encontra aqui!
          </p>
          <Link
            href="/produtos"
            className={buttonVariants({ size: "lg", variant: "secondary" })}
          >
            Ver Produtos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {banners.map((banner, index) => (
            <CarouselItem key={banner.id}>
              <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover hidden md:block"
                  priority={index === 0}
                />
                <Image
                  src={banner.mobileImage || banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover md:hidden"
                  priority={index === 0}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center">
                  <div className="container mx-auto px-4">
                    <div className="max-w-xl text-white">
                      <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 animate-fade-in">
                        {banner.title}
                      </h2>
                      {banner.subtitle && (
                        <p className="text-sm md:text-lg lg:text-xl mb-4 md:mb-6 animate-fade-in-delay">
                          {banner.subtitle}
                        </p>
                      )}
                      {banner.link && banner.buttonText && (
                        <Link
                          href={banner.link}
                          className={`${buttonVariants({ size: "lg", variant: "secondary" })} animate-fade-in-delay-2`}
                        >
                          {banner.buttonText}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Arrows */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex" />
      </Carousel>

      {/* Dots Indicator */}
      {count > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all ${
                index === current
                  ? "bg-white w-6"
                  : "bg-white/50 hover:bg-white/75"
              }`}
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
