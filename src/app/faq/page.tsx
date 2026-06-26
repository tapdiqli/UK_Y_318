import { Metadata } from 'next';
import PageShell, { ContentSection } from '@/components/PageShell/PageShell';
import SaaSQuestionsPanel from '@/components/SaaSQuestionsPanel/SaaSQuestionsPanel';

export const metadata: Metadata = {
  title: 'FAQ | Perguntas sobre Casinos Online Portugal | LusoJack',
  description:
    'Respostas a perguntas frequentes sobre bónus, licenciamento SRIJ, levantamentos e jogo responsável em Portugal.',
};

export default function FaqPage() {
  return (
    <PageShell
      title="Perguntas Frequentes"
      description="Tudo o que os jogadores portugueses precisam de saber sobre bónus, licenciamento, pagamentos e as nossas análises. Apenas +18."
    >
      <ContentSection title="Respostas Rápidas para Jogadores em Portugal">
        <p>
          Consulte as perguntas abaixo para respostas claras sobre licenciamento SRIJ, bónus de boas-vindas,
          requisitos de apostas, tempos de levantamento e jogo responsável. Para mais detalhe, visite a Base
          de Conhecimento ou a página de Contacto.
        </p>
      </ContentSection>
      <SaaSQuestionsPanel hideHeader embedded />
    </PageShell>
  );
}
