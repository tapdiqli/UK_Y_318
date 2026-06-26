import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Verificar Licenciamento SRIJ',
      description:
        'Cada análise começa pela confirmação de licença ativa do SRIJ. Operadores não licenciados em Portugal são excluídos imediatamente. Consultamos o registo oficial e confirmamos que a marca opera legalmente para jogadores portugueses.',
    },
    {
      number: '02',
      title: 'Testar Bónus, Jogos e Pagamentos',
      description:
        'Avaliamos bónus de boas-vindas, requisitos de apostas, biblioteca de jogos, MB Way, Multibanco e tempos de levantamento. Procuramos termos transparentes, rollover justo e pagamentos fiáveis em euros.',
    },
    {
      number: '03',
      title: 'Avaliar Experiência e Jogo Responsável',
      description:
        'Analisamos usabilidade mobile, apoio ao cliente em português e ferramentas de jogo responsável — limites de depósito, alertas de sessão, pausas e autoexclusão. O bem-estar do jogador pesa fortemente nas classificações.',
    },
    {
      number: '04',
      title: 'Publicar Rankings e Atualizar Conteúdos',
      description:
        'Os melhores casinos aparecem com prós claros, detalhes de bónus e links diretos. Monitorizamos alterações de ofertas, atualizações regulatórias e feedback de jogadores para manter recomendações atuais.',
    },
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Como Analisamos Casinos Online em Portugal</h2>
          <p className="text-slate-400 max-w-2xl text-lg">
            Um processo transparente em quatro passos para ajudar jogadores portugueses a encontrar casinos
            licenciados, fiáveis e com boa proteção ao jogador.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-10 items-start">
              <div className="flex-shrink-0">
                <div className="text-5xl font-black text-slate-700 select-none">{step.number}</div>
              </div>
              <div className="md:pt-2">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">{step.title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
