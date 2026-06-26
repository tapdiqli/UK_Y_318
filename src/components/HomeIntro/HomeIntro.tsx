import React from 'react';

export default function HomeIntro() {
  return (
    <section className="w-full py-12 px-4 sm:px-6 bg-white border-b border-[var(--card-border)]">
      <div className="max-w-4xl mx-auto space-y-6 text-slate-600 leading-relaxed">
        <h2 className="text-2xl md:text-3xl font-black text-[var(--foreground)] text-center">
          O Seu Guia de Confiança para Casinos Online em Portugal
        </h2>
        <p>
          Escolher um casino online em Portugal exige mais do que selecionar o maior bónus de boas-vindas.
          Precisa de um operador licenciado pelo SRIJ (Serviço de Regulação e Inspeção de Jogos), com termos
          transparentes, levantamentos fiáveis e ferramentas de jogo responsável. A LusoJack compara os melhores
          casinos legais para jogadores portugueses.
        </p>
        <p>
          Analisamos bónus, requisitos de apostas, slots, casino ao vivo, métodos de pagamento como MB Way e
          Multibanco, aplicações móveis e apoio ao cliente. Cada recomendação segue critérios editoriais rigorosos
          e é atualizada regularmente.
        </p>
        <p className="text-sm text-slate-500 text-center font-medium">
          Apenas +18. O jogo pode causar dependência. Jogue com responsabilidade. Linha Vida: 1414.
        </p>
      </div>
    </section>
  );
}
