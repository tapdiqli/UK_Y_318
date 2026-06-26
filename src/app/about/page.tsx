import { Metadata } from 'next';
import PageShell, { ContentSection } from '@/components/PageShell/PageShell';

export const metadata: Metadata = {
  title: 'Sobre Nós | Análises de Casinos Online Portugal | LusoJack',
  description:
    'Saiba como a LusoJack analisa casinos online licenciados pelo SRIJ em Portugal, os nossos padrões editoriais e compromisso com o jogo responsável.',
};

export default function AboutPage() {
  return (
    <PageShell
      title="Sobre a LusoJack"
      description="Análises e comparações independentes de casinos online em Portugal. Apenas +18. Jogue com responsabilidade."
    >
      <ContentSection title="Quem Somos">
        <p>
          A LusoJack é um site independente de comparação e análise de casinos online em Portugal. Investigamos,
          testamos e comparamos operadores licenciados pelo SRIJ (Serviço de Regulação e Inspeção de Jogos) para
          que os jogadores encontrem casinos fiáveis, com bónus justos, pagamentos seguros e ferramentas de jogo
          responsável.
        </p>
        <p>
          A nossa equipa editorial acompanha o mercado português regularmente, monitorizando bónus de boas-vindas,
          bibliotecas de jogos, métodos de pagamento como MB Way e Multibanco, qualidade do apoio ao cliente e
          funcionalidades de proteção ao jogador.
        </p>
      </ContentSection>

      <ContentSection title="Como Analisamos os Casinos">
        <p>
          Cada casino destacado na LusoJack passa por um processo estruturado de análise. Começamos pela
          licenciamento e conformidade regulatória — operar sem licença SRIJ válida é eliminatório. Depois
          avaliamos termos de bónus, requisitos de apostas, variedade de jogos, velocidade de levantamentos,
          experiência mobile e ferramentas de jogo responsável.
        </p>
        <p>
          As classificações refletem a nossa opinião editorial com base em informação pública, feedback de
          jogadores e testes práticos quando possível. Os rankings podem mudar quando operadores alteram ofertas,
          termos ou qualidade de serviço.
        </p>
      </ContentSection>

      <ContentSection title="Divulgação de Afiliados">
        <p>
          A LusoJack é um recurso gratuito para jogadores. Alguns links neste site são links de afiliado, o que
          significa que podemos receber comissão se se registar ou depositar através das nossas recomendações.
          Isto nunca aumenta o custo para si e não compromete o nosso compromisso com análises honestas.
        </p>
        <p>
          As comissões ajudam-nos a manter o site, publicar guias e manter comparações atualizadas. Só promovemos
          operadores que cumprem os nossos padrões mínimos de licenciamento SRIJ, transparência e segurança do
          jogador.
        </p>
      </ContentSection>

      <ContentSection title="Compromisso com o Jogo Responsável">
        <p>
          O jogo deve ser entretenimento, não uma solução para problemas financeiros. Destacamos mensagens +18,
          ligamos para a Linha Vida (1414) e jogoresponsavel.pt, e encorajamos todos os jogadores a definir
          limites antes de jogar.
        </p>
        <p>
          Se o jogo deixar de ser divertido, pare e peça ajuda. Apoio gratuito e confidencial está disponível
          24 horas por dia através da Linha Vida: 1414.
        </p>
      </ContentSection>
    </PageShell>
  );
}
