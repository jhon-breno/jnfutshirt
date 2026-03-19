import { Metadata } from "next";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade | JN FutShirt",
  description:
    "Conheça nossa política de privacidade e como protegemos seus dados.",
};

export default function PoliticaPrivacidadePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Shield className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl font-bold mb-4">Política de Privacidade</h1>
          <p className="text-muted-foreground">
            Última atualização: 19 de março de 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Introdução</h2>
            <p className="text-muted-foreground mb-4">
              A JN FutShirt (&quot;nós&quot;, &quot;nosso&quot; ou
              &quot;nossa&quot;) está comprometida em proteger sua privacidade.
              Esta Política de Privacidade explica como coletamos, usamos,
              divulgamos e protegemos suas informações quando você visita nosso
              site e utiliza nossos serviços.
            </p>
            <p className="text-muted-foreground">
              Ao utilizar nosso site, você concorda com a coleta e uso de
              informações de acordo com esta política. A política está em
              conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº
              13.709/2018).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              2. Informações que Coletamos
            </h2>
            <h3 className="text-xl font-semibold mb-2">
              2.1 Informações fornecidas por você:
            </h3>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Nome completo</li>
              <li>Endereço de e-mail</li>
              <li>Número de telefone</li>
              <li>CPF (para emissão de nota fiscal)</li>
              <li>Endereço de entrega</li>
              <li>
                Informações de pagamento (processadas por terceiros seguros)
              </li>
            </ul>

            <h3 className="text-xl font-semibold mb-2">
              2.2 Informações coletadas automaticamente:
            </h3>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Endereço IP</li>
              <li>Tipo de navegador e dispositivo</li>
              <li>Páginas visitadas e tempo de permanência</li>
              <li>Cookies e tecnologias similares</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              3. Como Usamos suas Informações
            </h2>
            <p className="text-muted-foreground mb-4">
              Utilizamos suas informações para:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Processar e entregar seus pedidos</li>
              <li>Enviar confirmações de pedido e atualizações de entrega</li>
              <li>Responder suas dúvidas e solicitações</li>
              <li>Enviar comunicações de marketing (com seu consentimento)</li>
              <li>Melhorar nosso site e serviços</li>
              <li>Prevenir fraudes e garantir a segurança</li>
              <li>Cumprir obrigações legais</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              4. Compartilhamento de Informações
            </h2>
            <p className="text-muted-foreground mb-4">
              Não vendemos suas informações pessoais. Podemos compartilhar seus
              dados apenas com:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Processadores de pagamento:</strong> Para processar
                transações de forma segura
              </li>
              <li>
                <strong>Transportadoras:</strong> Para entregar seus pedidos
              </li>
              <li>
                <strong>Autoridades:</strong> Quando exigido por lei ou ordem
                judicial
              </li>
              <li>
                <strong>Prestadores de serviço:</strong> Que nos auxiliam na
                operação do site (hospedagem, e-mail, etc.)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Segurança dos Dados</h2>
            <p className="text-muted-foreground">
              Implementamos medidas de segurança técnicas e organizacionais para
              proteger suas informações, incluindo:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Criptografia SSL/TLS em todo o site</li>
              <li>Armazenamento seguro de dados</li>
              <li>Acesso restrito a informações pessoais</li>
              <li>Monitoramento contínuo contra ameaças</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Seus Direitos (LGPD)</h2>
            <p className="text-muted-foreground mb-4">
              De acordo com a LGPD, você tem direito a:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Acesso:</strong> Solicitar uma cópia dos dados que temos
                sobre você
              </li>
              <li>
                <strong>Correção:</strong> Solicitar a correção de dados
                incompletos ou incorretos
              </li>
              <li>
                <strong>Exclusão:</strong> Solicitar a exclusão dos seus dados
              </li>
              <li>
                <strong>Portabilidade:</strong> Receber seus dados em formato
                estruturado
              </li>
              <li>
                <strong>Revogação:</strong> Retirar seu consentimento a qualquer
                momento
              </li>
              <li>
                <strong>Oposição:</strong> Se opor ao tratamento de seus dados
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Para exercer qualquer um desses direitos, entre em contato conosco
              através do e-mail: privacidade@jnfutshirt.com.br
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Cookies</h2>
            <p className="text-muted-foreground mb-4">
              Utilizamos cookies para melhorar sua experiência em nosso site.
              Cookies são pequenos arquivos armazenados em seu dispositivo que
              nos ajudam a:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Manter você logado em sua conta</li>
              <li>Lembrar itens no seu carrinho</li>
              <li>Entender como você usa nosso site</li>
              <li>Personalizar conteúdo e anúncios</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Você pode configurar seu navegador para recusar cookies, mas isso
              pode afetar algumas funcionalidades do site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. Retenção de Dados</h2>
            <p className="text-muted-foreground">
              Mantemos seus dados pelo tempo necessário para cumprir as
              finalidades descritas nesta política, a menos que um período de
              retenção mais longo seja exigido por lei (como registros fiscais).
              Dados de conta são mantidos enquanto sua conta estiver ativa.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              9. Alterações nesta Política
            </h2>
            <p className="text-muted-foreground">
              Podemos atualizar esta Política de Privacidade periodicamente.
              Notificaremos sobre alterações significativas por e-mail ou
              através de um aviso em nosso site. Recomendamos que você revise
              esta página regularmente.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">10. Contato</h2>
            <p className="text-muted-foreground">
              Se você tiver dúvidas sobre esta Política de Privacidade ou sobre
              como tratamos seus dados, entre em contato:
            </p>
            <ul className="list-none text-muted-foreground mt-4">
              <li>
                <strong>E-mail:</strong> privacidade@jnfutshirt.com.br
              </li>
              <li>
                <strong>Telefone:</strong> (11) 99999-9999
              </li>
              <li>
                <strong>Encarregado de Dados (DPO):</strong>{" "}
                dpo@jnfutshirt.com.br
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
