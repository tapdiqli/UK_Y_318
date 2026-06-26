import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function SaaSValueProposition() {
  return (
    <section className="w-full bg-[var(--background)] py-4 md:py-8 border-b border-[var(--card-border)] overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:text-center flex flex-col md:items-center">
        <h1 className="text-2xl md:text-5xl  font-black text-[var(--foreground)] tracking-tight md:mb-6 leading-tight">
          Melhores Casinos Online em Portugal —{' '}
          <span className="text-[var(--primary-blue)]">Análises e Bónus</span>
        </h1>

        <p className="text-xs md:text-base text-slate-500 my-3  md:mb-8 max-w-2xl leading-relaxed">
          Compare casinos online licenciados em Portugal com análises independentes, bónus de boas-vindas,
          levantamentos rápidos e verificação de licença SRIJ. Informação clara para jogar com segurança.
          Apenas +18. Jogue com responsabilidade.
        </p>

        <div className="w-full sm:w-auto -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto sm:overflow-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex flex-nowrap items-center justify-start sm:justify-center gap-4 sm:gap-8 text-sm font-semibold text-slate-500 w-max sm:w-auto mx-auto sm:mx-0">
            <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
              <CheckCircle2 size={18} className="text-[var(--primary-blue)] shrink-0" />
              <span>Operadores Licenciados SRIJ</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
              <CheckCircle2 size={18} className="text-[var(--primary-blue)] shrink-0" />
              <span>Análises Independentes</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
              <CheckCircle2 size={18} className="text-[var(--primary-blue)] shrink-0" />
              <span>+18 Jogo Responsável</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
