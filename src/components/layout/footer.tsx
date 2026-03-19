import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-black bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent">
                JN
              </span>
              <span className="text-2xl font-bold ml-1">FutShirt</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A melhor loja de camisas de futebol do Brasil. Camisas oficiais e
              réplicas de alta qualidade dos maiores clubes do mundo.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className="space-y-4">
            <h3 className="font-semibold">Links Rápidos</h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="/sobre"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Sobre Nós
              </Link>
              <Link
                href="/contato"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contato
              </Link>
              <Link
                href="/faq"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Perguntas Frequentes
              </Link>
              <Link
                href="/politica-privacidade"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/termos-uso"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Termos de Uso
              </Link>
              <Link
                href="/trocas-devolucoes"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Trocas e Devoluções
              </Link>
            </nav>
          </div>

          {/* Categorias */}
          <div className="space-y-4">
            <h3 className="font-semibold">Categorias</h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="/categoria/clubes-brasileiros"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Clubes Brasileiros
              </Link>
              <Link
                href="/categoria/selecoes"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Seleções
              </Link>
              <Link
                href="/categoria/clubes-europeus"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Clubes Europeus
              </Link>
              <Link
                href="/categoria/retro"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Retrô
              </Link>
              <Link
                href="/categoria/personalizadas"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Personalizadas
              </Link>
            </nav>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>(85) 99946-9423</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contato@jnfutshirt.com.br</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Fortaleza - CE, Brasil</span>
              </div>
            </div>

            {/* Métodos de Pagamento */}
            <div className="pt-4">
              <h4 className="text-sm font-medium mb-2">Formas de Pagamento</h4>
              <div className="flex flex-wrap gap-2">
                <div className="bg-background rounded px-2 py-1 text-xs border">
                  PIX
                </div>
                <div className="bg-background rounded px-2 py-1 text-xs border">
                  Cartão
                </div>
                <div className="bg-background rounded px-2 py-1 text-xs border">
                  Boleto
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} JN FutShirt. Todos os direitos
            reservados.
          </p>
          <p>Desenvolvido com ⚽ para os amantes do futebol</p>
        </div>
      </div>
    </footer>
  );
}
