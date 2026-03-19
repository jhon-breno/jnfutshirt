import { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de Uso | JN FutShirt",
  description: "Leia nossos termos e condições de uso do site JN FutShirt.",
};

export default function TermosUsoPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <FileText className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl font-bold mb-4">Termos de Uso</h1>
          <p className="text-muted-foreground">
            Última atualização: 19 de março de 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Aceitação dos Termos</h2>
            <p className="text-muted-foreground">
              Ao acessar e usar o site JN FutShirt (www.jnfutshirt.com.br), você
              concorda em cumprir e estar vinculado aos seguintes termos e
              condições de uso. Se você não concordar com qualquer parte destes
              termos, não utilize nosso site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Definições</h2>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>&quot;Site&quot;</strong>: refere-se ao website
                www.jnfutshirt.com.br e todos os seus subdomínios
              </li>
              <li>
                <strong>&quot;Usuário&quot;</strong>: qualquer pessoa que acesse
                ou utilize o site
              </li>
              <li>
                <strong>&quot;Cliente&quot;</strong>: usuário que realiza uma
                compra em nosso site
              </li>
              <li>
                <strong>&quot;Produtos&quot;</strong>: camisas de futebol e
                outros itens comercializados
              </li>
              <li>
                <strong>&quot;Nós&quot; ou &quot;JN FutShirt&quot;</strong>:
                refere-se à empresa operadora do site
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Uso do Site</h2>
            <h3 className="text-xl font-semibold mb-2">3.1 Elegibilidade</h3>
            <p className="text-muted-foreground mb-4">
              O uso do site é permitido para maiores de 18 anos ou menores com
              supervisão de responsável legal. Ao realizar uma compra, você
              declara ter capacidade legal para celebrar contratos.
            </p>

            <h3 className="text-xl font-semibold mb-2">3.2 Conta de Usuário</h3>
            <p className="text-muted-foreground mb-4">
              Ao criar uma conta, você é responsável por manter a
              confidencialidade de sua senha e por todas as atividades
              realizadas em sua conta. Você concorda em nos notificar
              imediatamente sobre qualquer uso não autorizado.
            </p>

            <h3 className="text-xl font-semibold mb-2">3.3 Uso Proibido</h3>
            <p className="text-muted-foreground mb-2">É proibido:</p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Usar o site para fins ilegais ou não autorizados</li>
              <li>Tentar acessar áreas restritas do site</li>
              <li>Transmitir vírus ou código malicioso</li>
              <li>Coletar informações de outros usuários sem consentimento</li>
              <li>Usar bots, scrapers ou ferramentas automatizadas</li>
              <li>Revender nossos produtos sem autorização</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Produtos e Preços</h2>
            <h3 className="text-xl font-semibold mb-2">
              4.1 Descrição dos Produtos
            </h3>
            <p className="text-muted-foreground mb-4">
              Nos esforçamos para descrever nossos produtos com precisão.
              Trabalhamos com réplicas de alta qualidade de camisas de futebol.
              As cores podem variar ligeiramente devido às configurações de
              monitor.
            </p>

            <h3 className="text-xl font-semibold mb-2">4.2 Preços</h3>
            <p className="text-muted-foreground mb-4">
              Todos os preços são em Reais (R$) e incluem impostos aplicáveis. O
              frete é calculado separadamente. Reservamo-nos o direito de
              alterar preços a qualquer momento, mas pedidos já confirmados não
              serão afetados.
            </p>

            <h3 className="text-xl font-semibold mb-2">4.3 Disponibilidade</h3>
            <p className="text-muted-foreground">
              A disponibilidade dos produtos está sujeita ao estoque existente.
              Em caso de indisponibilidade após a compra, entraremos em contato
              para oferecer alternativas ou reembolso.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Pedidos e Pagamentos</h2>
            <h3 className="text-xl font-semibold mb-2">5.1 Processamento</h3>
            <p className="text-muted-foreground mb-4">
              A confirmação do pedido não garante a disponibilidade do produto.
              O contrato de compra só é estabelecido após a confirmação do
              pagamento e envio do produto.
            </p>

            <h3 className="text-xl font-semibold mb-2">5.2 Cancelamento</h3>
            <p className="text-muted-foreground mb-4">
              Reservamo-nos o direito de cancelar pedidos em casos de erro de
              preço, suspeita de fraude, indisponibilidade de estoque ou outras
              circunstâncias excepcionais. O cliente será notificado e
              reembolsado integralmente.
            </p>

            <h3 className="text-xl font-semibold mb-2">5.3 Segurança</h3>
            <p className="text-muted-foreground">
              Todas as transações são processadas através de gateways de
              pagamento seguros. Não armazenamos dados completos de cartão de
              crédito em nossos servidores.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Entrega</h2>
            <p className="text-muted-foreground mb-4">
              Os prazos de entrega são estimativas e podem variar devido a
              fatores externos como greves, condições climáticas ou atrasos das
              transportadoras. Não nos responsabilizamos por atrasos causados
              por terceiros.
            </p>
            <p className="text-muted-foreground">
              O risco de perda ou dano ao produto é transferido ao cliente no
              momento da entrega. Em caso de problemas na entrega, entre em
              contato imediatamente.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Trocas e Devoluções</h2>
            <p className="text-muted-foreground mb-4">
              As trocas e devoluções são regidas pelo Código de Defesa do
              Consumidor e por nossa política específica. Consulte nossa página
              de{" "}
              <a
                href="/trocas-devolucoes"
                className="text-primary hover:underline"
              >
                Trocas e Devoluções
              </a>{" "}
              para detalhes completos.
            </p>
            <p className="text-muted-foreground">
              O direito de arrependimento pode ser exercido em até 7 dias após o
              recebimento do produto, conforme Art. 49 do CDC.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              8. Propriedade Intelectual
            </h2>
            <p className="text-muted-foreground mb-4">
              Todo o conteúdo do site (textos, imagens, logos, layouts) é de
              propriedade da JN FutShirt ou licenciado para nosso uso. É
              proibida a reprodução sem autorização expressa.
            </p>
            <p className="text-muted-foreground">
              As marcas de clubes e seleções pertencem aos seus respectivos
              proprietários. A JN FutShirt não possui afiliação oficial com
              esses clubes ou organizações esportivas.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              9. Limitação de Responsabilidade
            </h2>
            <p className="text-muted-foreground mb-4">
              Na extensão máxima permitida por lei, a JN FutShirt não será
              responsável por:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Danos indiretos, incidentais ou consequenciais</li>
              <li>Perda de dados ou lucros cessantes</li>
              <li>Interrupções no serviço do site</li>
              <li>Ações de terceiros ou força maior</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              10. Alterações nos Termos
            </h2>
            <p className="text-muted-foreground">
              Reservamo-nos o direito de modificar estes termos a qualquer
              momento. As alterações entram em vigor imediatamente após a
              publicação no site. O uso continuado do site após alterações
              constitui aceitação dos novos termos.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">11. Lei Aplicável</h2>
            <p className="text-muted-foreground">
              Estes termos são regidos pelas leis da República Federativa do
              Brasil. Qualquer disputa será submetida ao foro da comarca de São
              Paulo - SP, com exclusão de qualquer outro, por mais privilegiado
              que seja.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">12. Contato</h2>
            <p className="text-muted-foreground">
              Para dúvidas sobre estes Termos de Uso, entre em contato:
            </p>
            <ul className="list-none text-muted-foreground mt-4">
              <li>
                <strong>E-mail:</strong> contato@jnfutshirt.com.br
              </li>
              <li>
                <strong>Telefone:</strong> (11) 99999-9999
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
