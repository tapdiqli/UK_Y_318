import { Metadata } from 'next';
import PageShell, { ContentSection } from '@/components/PageShell/PageShell';

export const metadata: Metadata = {
  title: 'Contacto | LusoJack Análises de Casinos Portugal',
  description:
    'Contacte a equipa editorial LusoJack para questões sobre análises, parcerias ou correções. Apenas +18.',
};

export default function ContactPage() {
  return (
    <PageShell
      title="Contacto"
      description="Questões sobre as nossas análises, parcerias de afiliados ou recursos de jogo responsável? Fale connosco."
    >
      <ContentSection title="Questões Gerais">
        <p>
          Para perguntas sobre análises de casinos, rankings de comparação, artigos da base de conhecimento ou
          como avaliamos operadores em Portugal, contacte a nossa equipa editorial. Respondemos normalmente em
          dois dias úteis.
        </p>
        <div className="rounded-xl border border-[var(--card-border)] bg-white p-6 shadow-sm">
          <p className="font-bold text-[var(--foreground)] mb-1">Editorial e Apoio</p>
          <p className="text-slate-600">support@lusojack.com</p>
        </div>
      </ContentSection>

      <ContentSection title="Parcerias e Afiliados">
        <p>
          Operadores de casino licenciados pelo SRIJ e gestores de afiliados podem contactar-nos sobre
          oportunidades de listagem, atualizações de ofertas ou documentação de conformidade. Inclua o número
          de licença SRIJ e detalhes da marca na mensagem.
        </p>
        <div className="rounded-xl border border-[var(--card-border)] bg-white p-6 shadow-sm">
          <p className="font-bold text-[var(--foreground)] mb-1">Parcerias</p>
          <p className="text-slate-600">partners@lusojack.com</p>
        </div>
      </ContentSection>

      <ContentSection title="Reportar um Problema">
        <p>
          Se acredita que uma listagem contém termos de bónus desatualizados, informação de licença incorreta
          ou conteúdo enganoso, informe-nos. Levamos a precisão a sério e revemos páginas sinalizadas
          rapidamente.
        </p>
        <div className="rounded-xl border border-[var(--card-border)] bg-white p-6 shadow-sm">
          <p className="font-bold text-[var(--foreground)] mb-1">Correções</p>
          <p className="text-slate-600">corrections@lusojack.com</p>
        </div>
      </ContentSection>

      <ContentSection title="Horário de Atendimento">
        <p>
          A nossa equipa opera de segunda a sexta, das 9h00 às 18h00 (hora de Lisboa). Mensagens recebidas
          fora deste horário serão respondidas no dia útil seguinte.
        </p>
        <p className="text-sm text-slate-500">
          A LusoJack fornece informação sobre jogo online. Não operamos casino, processamos pagamentos nem
          tratamos de contas de jogadores. Para apoio específico de conta, contacte diretamente o operador.
        </p>
      </ContentSection>
    </PageShell>
  );
}
