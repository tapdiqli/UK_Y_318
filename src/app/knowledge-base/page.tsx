import { Metadata } from 'next';
import PageShell, { ContentSection } from '@/components/PageShell/PageShell';
import KnowledgeBaseContent from '@/components/KnowledgeBaseContent/KnowledgeBaseContent';

export const metadata: Metadata = {
  title: 'Base de Conhecimento | Guias de Casinos Portugal | LusoJack',
  description:
    'Guias sobre licenciamento SRIJ, bónus de boas-vindas, MB Way, Multibanco, jogos de casino e jogo responsável em Portugal.',
};

export default function KnowledgeBasePage() {
  return (
    <PageShell
      title="Base de Conhecimento"
      description="Guias detalhados sobre licenciamento, bónus, pagamentos, jogos e jogo responsável em Portugal. Apenas +18."
    >
      <ContentSection title="Guias para Jogadores Portugueses">
        <p>
          A nossa base de conhecimento cobre os temas que mais interessam aos jogadores em Portugal: como
          funciona o licenciamento SRIJ, o que procurar num bónus de boas-vindas, métodos de pagamento
          disponíveis e como usar ferramentas de jogo responsável. Cada guia é escrito em linguagem clara
          com dicas práticas.
        </p>
      </ContentSection>
      <KnowledgeBaseContent />
    </PageShell>
  );
}
