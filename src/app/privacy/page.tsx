import { Metadata } from 'next';
import PageShell, { ContentSection } from '@/components/PageShell/PageShell';

export const metadata: Metadata = {
  title: 'Política de Privacidade | LusoJack',
  description:
    'Como a LusoJack recolhe, utiliza e protege os seus dados pessoais. Política de privacidade em conformidade com o RGPD.',
};

export default function PrivacyPage() {
  return (
    <PageShell
      title="Política de Privacidade"
      description="Como a LusoJack recolhe, utiliza e protege os seus dados pessoais ao visitar o nosso site de análises de casinos em Portugal."
    >
      <p className="text-slate-500 -mt-4">Última atualização: 26 de junho de 2026</p>

      <ContentSection title="1. Quem Somos">
        <p>
          A LusoJack opera um website de análise e comparação de casinos online em Portugal. Esta Política de
          Privacidade explica como tratamos dados pessoais quando visita lusojack.com, nos contacta ou clica
          em links para operadores parceiros. Comprometemo-nos a proteger a sua privacidade em conformidade
          com o RGPD (Regulamento Geral sobre a Proteção de Dados) e a lei portuguesa aplicável.
        </p>
      </ContentSection>

      <ContentSection title="2. Informação que Recolhemos">
        <p>Podemos recolher os seguintes tipos de informação:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>
            <strong>Dados de contacto</strong> — como nome e email se nos enviar uma mensagem.
          </li>
          <li>
            <strong>Dados técnicos</strong> — incluindo endereço IP, tipo de browser, informação do dispositivo,
            páginas visitadas e URLs de referência recolhidos através de cookies e ferramentas de análise.
          </li>
          <li>
            <strong>Dados de tracking de afiliados</strong> — quando clica em links externos, parceiros podem
            receber identificadores de referência para atribuir registos ou depósitos à LusoJack.
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="3. Como Utilizamos a Sua Informação">
        <p>Utilizamos os dados recolhidos para:</p>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>Operar, manter e melhorar o website e conteúdos</li>
          <li>Responder a pedidos de contacto e correções</li>
          <li>Analisar tráfego e comportamento para melhorar guias e análises</li>
          <li>Acompanhar referências de afiliados e medir desempenho de marketing</li>
          <li>Cumprir obrigações legais e prevenir fraude ou abuso</li>
        </ul>
      </ContentSection>

      <ContentSection title="4. Cookies e Análise">
        <p>
          Utilizamos cookies e tecnologias semelhantes para memorizar preferências, medir desempenho do site e
          compreender como os visitantes utilizam as páginas. Pode controlar cookies nas definições do browser.
          Desativar cookies pode afetar certas funcionalidades.
        </p>
        <p>
          Podemos utilizar serviços de análise de terceiros (como Google Analytics) que recolhem dados
          agregados de utilização. Estes fornecedores processam dados de acordo com as respetivas políticas
          de privacidade.
        </p>
      </ContentSection>

      <ContentSection title="5. Links de Afiliados e Terceiros">
        <p>
          Ao clicar num link para um casino, abandona a LusoJack e fica sujeito à política de privacidade desse
          operador. Sites parceiros podem recolher dados pessoais quando se regista, verifica identidade ou
          deposita. Não controlamos como terceiros tratam os seus dados.
        </p>
      </ContentSection>

      <ContentSection title="6. Base Legal para o Tratamento">
        <p>
          Tratamos dados pessoais com base em interesses legítimos (operar e melhorar o website), consentimento
          (quando exigido para cookies não essenciais) e necessidade contratual (responder aos seus pedidos).
        </p>
      </ContentSection>

      <ContentSection title="7. Conservação de Dados">
        <p>
          Conservamos dados pessoais apenas pelo tempo necessário para cumprir os fins descritos nesta política,
          cumprir obrigações legais, resolver disputas e fazer cumprir acordos. Dados de análise são
          normalmente conservados de forma agregada.
        </p>
      </ContentSection>

      <ContentSection title="8. Os Seus Direitos">
        <p>
          Ao abrigo do RGPD, tem direito de acesso, retificação, apagamento, limitação, oposição ao tratamento
          e portabilidade dos seus dados, quando aplicável. Pode retirar consentimento a qualquer momento quando
          o tratamento se baseie em consentimento.
        </p>
        <p>
          Para exercer os seus direitos, contacte support@lusojack.com. Também tem direito a apresentar
          reclamação à CNPD (Comissão Nacional de Proteção de Dados) em cnpd.pt.
        </p>
      </ContentSection>

      <ContentSection title="9. Segurança de Dados">
        <p>
          Implementamos medidas técnicas e organizativas adequadas para proteger dados pessoais contra acesso
          não autorizado, alteração, divulgação ou destruição. Nenhum método de transmissão na internet é
          100% seguro e não podemos garantir segurança absoluta.
        </p>
      </ContentSection>

      <ContentSection title="10. Alterações a Esta Política">
        <p>
          Podemos atualizar esta Política de Privacidade periodicamente. As alterações serão publicadas nesta
          página com data de &quot;Última atualização&quot; revista.
        </p>
      </ContentSection>

      <ContentSection title="11. Contacto">
        <p>Para questões de privacidade ou pedidos de dados, envie email para support@lusojack.com.</p>
      </ContentSection>
    </PageShell>
  );
}
