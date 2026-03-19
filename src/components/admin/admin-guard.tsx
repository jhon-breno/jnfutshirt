"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAdminStore } from "@/store/admin-store";
import { Loader2 } from "lucide-react";

interface AdminGuardProps {
  children: React.ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated } = useAdminStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Aguarda hidratação do Zustand
    const checkAuth = () => {
      setIsLoading(false);

      // Se está na página de login, não precisa verificar
      if (pathname === "/admin/login") {
        return;
      }

      // Se não está autenticado, redireciona para login
      if (!isAuthenticated) {
        router.push("/admin/login");
      }
    };

    // Pequeno delay para garantir hidratação
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [isAuthenticated, pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Se está na página de login, renderiza sem verificação
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // Se não está autenticado, não renderiza nada (redirecionando)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return <>{children}</>;
}
