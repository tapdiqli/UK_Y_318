import React from 'react';
import { Star } from 'lucide-react';

export default function UserReviews() {
  const reviews = [
    {
      name: 'João S.',
      role: 'Jogador Verificado em Portugal',
      content:
        'Usei a LusoJack para comparar bónus antes de me registar. A explicação dos requisitos de apostas evitou-me escolher uma oferta impossível de cumprir. Acabei num casino com levantamentos MB Way rápidos e limites de depósito fáceis de configurar.',
      rating: 5,
    },
    {
      name: 'Ana R.',
      role: 'Jogadora Verificada em Portugal',
      content:
        'Análises claras e sem exageros. Gostei de saber que só listam operadores licenciados pelo SRIJ. O artigo sobre autoexclusão e jogo responsável foi útil quando precisei de fazer uma pausa.',
      rating: 5,
    },
    {
      name: 'Miguel T.',
      role: 'Jogador Verificado em Portugal',
      content:
        'Bom site de comparação para Portugal. A classificação pareceu justa e o bónus do casino em destaque era exatamente o anunciado. Levantamento demorou cerca de 24 horas após verificação. Voltarei a consultar antes de testar um novo operador.',
      rating: 4,
    },
  ];

  return (
    <section className="w-full py-20 px-4 sm:px-6 bg-[var(--light-gray)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[var(--foreground)] mb-4">
            O Que Dizem os Jogadores Portugueses
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Feedback de jogadores que usaram a LusoJack para comparar casinos licenciados em Portugal, perceber
            termos de bónus e encontrar operadores com pagamentos fiáveis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border border-[var(--card-border)] shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <p className="text-slate-700 italic mb-8 leading-relaxed">&quot;{review.content}&quot;</p>
              <div className="mt-auto">
                <div className="font-bold text-slate-900">{review.name}</div>
                <div className="text-sm text-slate-500">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
