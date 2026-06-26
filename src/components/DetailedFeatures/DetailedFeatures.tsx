import React from 'react';
import { CreditCard, Gift, Headphones, Shield, Smartphone, Trophy } from 'lucide-react';

export default function DetailedFeatures() {
  const features = [
    {
      icon: <Shield className="text-[var(--primary-blue)] w-8 h-8" />,
      title: 'Verificação de Licença SRIJ',
      description:
        'Só recomendamos operadores licenciados pelo SRIJ em Portugal. Cada análise confirma o estado da licença, o cumprimento regulatório e as obrigações de proteção ao jogador antes de incluir um casino no nosso site.',
    },
    {
      icon: <Gift className="text-emerald-500 w-8 h-8" />,
      title: 'Análise de Bónus de Boas-Vindas',
      description:
        'Explicamos bónus de depósito, rodadas grátis, requisitos de apostas, prazos de validade e contribuição por jogo — para perceber o valor real da oferta, não apenas o valor anunciado.',
    },
    {
      icon: <Trophy className="text-purple-500 w-8 h-8" />,
      title: 'Jogos e Fornecedores',
      description:
        'Avaliamos slots, roleta, blackjack, casino ao vivo e jackpots progressivos. Verificamos variedade, RTP e qualidade de fornecedores como NetEnt, Pragmatic Play e Evolution.',
    },
    {
      icon: <CreditCard className="text-amber-500 w-8 h-8" />,
      title: 'Pagamentos e Levantamentos',
      description:
        'Comparamos MB Way, Multibanco, cartões de débito, PayPal, Skrill e transferências bancárias. Levantamentos rápidos, sem taxas ocultas, são fatores-chave em cada classificação.',
    },
    {
      icon: <Smartphone className="text-pink-500 w-8 h-8" />,
      title: 'Experiência Mobile',
      description:
        'A maioria dos jogadores portugueses joga no telemóvel. Testamos browser mobile e apps dedicadas quanto à velocidade, usabilidade e ferramentas de jogo responsável.',
    },
    {
      icon: <Headphones className="text-teal-500 w-8 h-8" />,
      title: 'Apoio e Jogo Responsável',
      description:
        'Chat em português, centros de ajuda claros e ferramentas robustas — limites de depósito, pausas, autoexclusão e integração com programas de jogo responsável — são essenciais.',
    },
  ];

  return (
    <section id="features" className="w-full py-20 px-4 sm:px-6 bg-white border-y border-[var(--card-border)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--foreground)] mb-4">
            O Que Analisamos em Cada Casino Português
          </h2>
          <p className="text-slate-500 max-w-3xl mx-auto text-lg">
            A nossa metodologia cobre licenciamento SRIJ, bónus, jogos, pagamentos, mobile e jogo responsável —
            os fatores que mais importam aos jogadores em Portugal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors hover:shadow-lg"
            >
              <div className="bg-white w-16 h-16 rounded-xl shadow-sm border border-slate-200 flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feat.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
