import { Metadata } from 'next';
import PageShell, { ContentSection } from '@/components/PageShell/PageShell';

export const metadata: Metadata = {
  title: 'Termos e Condições | LusoJack',
  description:
    'Termos e condições de utilização da LusoJack, site de comparação e afiliados de casinos online em Portugal. Apenas +18.',
};

export default function TermsPage() {
  return (
    <PageShell
      title="Termos e Condições"
      description="Leia estes termos cuidadosamente antes de utilizar a LusoJack. Ao aceder a este website, concorda com as seguintes condições."
    >
      <p className="text-slate-500 -mt-4">Última atualização: 26 de junho de 2026</p>

      <ContentSection title="1. Sobre Este Website">
        <p>
          A LusoJack (&quot;nós&quot;, &quot;nos&quot;, &quot;nosso&quot;) opera um website informativo que analisa e compara casinos
          online licenciados em Portugal. Fornecemos conteúdo editorial, rankings, guias e links para operadores
          de jogo terceiros. Não operamos casino, aceitamos apostas nem processamos fundos de jogadores.
        </p>
      </ContentSection>

      <ContentSection title="2. Elegibilidade — Apenas +18">
        <p>
          Este website destina-se exclusivamente a indivíduos com 18 anos ou mais, legalmente autorizados a
          jogar em Portugal. Ao utilizar a LusoJack, confirma que cumpre o requisito legal de idade mínima.
          O jogo por menores é ilegal. Não direcionamos conteúdo a menores.
        </p>
      </ContentSection>

      <ContentSection title="3. Finalidade Informativa">
        <p>
          Todo o conteúdo na LusoJack é fornecido para fins informativos e de entretenimento. Análises,
          classificações, descrições de bónus e guias representam a nossa opinião editorial no momento da
          publicação. Ofertas, termos e serviços em casinos terceiros podem mudar sem aviso. Verifique
          sempre os termos atuais diretamente no site do operador antes de se registar ou depositar.
        </p>
        <p>
          Não garantimos ganhos, disponibilidade de bónus ou resultados específicos do jogo. O jogo envolve
          risco financeiro e a casa tem vantagem matemática a longo prazo.
        </p>
      </ContentSection>

      <ContentSection title="4. Relações de Afiliado">
        <p>
          A LusoJack participa em programas de afiliados. Quando clica em certos links e se regista ou deposita
          num casino parceiro, podemos receber comissão sem custo adicional para si. A receita de afiliados
          suporta a operação deste website. As relações de afiliado são divulgadas na página Sobre.
        </p>
      </ContentSection>

      <ContentSection title="5. Websites de Terceiros">
        <p>
          Links para casinos externos são fornecidos para sua conveniência. Não somos responsáveis pelo
          conteúdo, políticas, termos ou conduta de operadores terceiros. A sua relação com qualquer casino
          é regida pelos termos e condições e política de privacidade desse operador.
        </p>
      </ContentSection>

      <ContentSection title="6. Precisão da Informação">
        <p>
          Esforçamo-nos por manter informação precisa e atualizada, mas não garantimos que todo o conteúdo seja
          completo, atual ou isento de erros. Se identificar informação incorreta, contacte corrections@lusojack.com.
        </p>
      </ContentSection>

      <ContentSection title="7. Jogo Responsável">
        <p>
          Encorajamos o jogo responsável. Defina limites, nunca tente recuperar perdas e procure ajuda se o
          jogo se tornar um problema. Recursos incluem a Linha Vida (1414), jogoresponsavel.pt e o SRIJ.
        </p>
      </ContentSection>

      <ContentSection title="8. Limitação de Responsabilidade">
        <p>
          Na máxima extensão permitida por lei, a LusoJack não será responsável por perdas diretas, indiretas,
          incidentais ou consequenciais resultantes da utilização deste website ou do jogo em operadores
          terceiros ligados a partir deste site.
        </p>
      </ContentSection>

      <ContentSection title="9. Alterações a Estes Termos">
        <p>
          Podemos atualizar estes Termos e Condições a qualquer momento. A utilização continuada do website
          após a publicação de alterações constitui aceitação dos termos revistos.
        </p>
      </ContentSection>

      <ContentSection title="10. Contacto">
        <p>Para questões sobre estes termos, envie email para support@lusojack.com.</p>
      </ContentSection>
    </PageShell>
  );
}
