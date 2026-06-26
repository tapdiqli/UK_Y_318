"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

type SaaSQuestionsPanelProps = {
  title?: string;
  subtitle?: string;
  hideHeader?: boolean;
  embedded?: boolean;
};

export default function SaaSQuestionsPanel({
  title = 'FAQ',
  subtitle = 'Respostas a perguntas frequentes sobre casinos online em Portugal, bónus e a nossa metodologia de análise.',
  hideHeader = false,
  embedded = false,
}: SaaSQuestionsPanelProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Os casinos na LusoJack são licenciados em Portugal?',
      answer:
        'Sim. Só destacamos operadores com licença válida emitida pelo SRIJ (Serviço de Regulação e Inspeção de Jogos). Pode verificar qualquer licença no registo público do SRIJ. Jogar em sites não licenciados não oferece proteção regulatória em Portugal.',
    },
    {
      question: 'Como funcionam os bónus de boas-vindas?',
      answer:
        'Os bónus de boas-vindas normalmente correspondem ao primeiro depósito ou oferecem rodadas grátis em slots selecionadas. Incluem condições como requisitos de apostas, prazos de validade, limites de aposta e restrições de jogos. Leia sempre os termos completos no site do operador antes de aceitar.',
    },
    {
      question: 'O que são requisitos de apostas?',
      answer:
        'Os requisitos de apostas (rollover) indicam quantas vezes deve apostar o valor do bónus — e por vezes o depósito — antes de poder levantar ganhos. Por exemplo, um bónus de 50€ com rollover 35x exige 1.750€ em apostas totais, sujeito a outros termos.',
    },
    {
      question: 'Posso usar MB Way e Multibanco nos casinos online?',
      answer:
        'Sim. Muitos operadores licenciados em Portugal aceitam MB Way e referências Multibanco, além de cartões de débito, PayPal, Skrill e transferência bancária. Os métodos disponíveis variam consoante o casino.',
    },
    {
      question: 'Quanto tempo demoram os levantamentos?',
      answer:
        'Depende do operador e do método. MB Way e carteiras digitais costumam ser processados em 24–48 horas após verificação. Transferências bancárias podem levar 2–5 dias úteis. O primeiro levantamento requer verificação de identidade (KYC).',
    },
    {
      question: 'A LusoJack cobra aos jogadores?',
      answer:
        'Não. A LusoJack é gratuita para jogadores. Podemos receber comissão de afiliado quando se regista através dos nossos links. Isto não aumenta o custo para si nem altera o bónus oferecido pelo operador.',
    },
    {
      question: 'Como classificam e analisam os casinos?',
      answer:
        'Avaliamos licenciamento SRIJ, justiça dos bónus, variedade de jogos, métodos de pagamento, velocidade de levantamentos, experiência mobile, apoio ao cliente e ferramentas de jogo responsável. As classificações refletem a nossa opinião editorial e podem mudar quando ofertas ou serviços mudam.',
    },
    {
      question: 'Que ferramentas de jogo responsável devo usar?',
      answer:
        'Defina limites de depósito e perda antes de jogar. Use alertas de sessão, faça pausas quando necessário e considere autoexclusão se precisar de parar. Se o jogo estiver a causar problemas, contacte a Linha Vida: 1414.',
    },
    {
      question: 'Posso confiar nas análises de casinos online?',
      answer:
        'Procure sites transparentes que divulguem relações de afiliado, expliquem critérios de classificação e listem apenas operadores licenciados pelo SRIJ. A LusoJack publica a metodologia na página Sobre e atualiza listagens quando termos ou serviços mudam.',
    },
    {
      question: 'Qual é a idade mínima para jogar online em Portugal?',
      answer:
        'Deve ter 18 anos ou mais para jogar online em Portugal. Os operadores licenciados verificam a idade no registo. É ilegal permitir que menores joguem e não promovemos o jogo a menores.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`w-full bg-[var(--background)] ${embedded ? '' : 'py-16 px-4 sm:px-6'}`}>
      <div className={embedded ? 'w-full' : 'max-w-3xl mx-auto'}>
        {!hideHeader && (
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[var(--foreground)] mb-3">{title}</h2>
            <p className="text-slate-500 font-medium">{subtitle}</p>
          </div>
        )}

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`border rounded-xl transition-all duration-200 ${
                openIndex === idx
                  ? 'border-[var(--primary-blue)] bg-blue-50/20 shadow-sm'
                  : 'border-[var(--card-border)] bg-white hover:border-slate-300'
              }`}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-blue)] focus-visible:ring-inset rounded-xl"
                onClick={() => toggleFaq(idx)}
                aria-expanded={openIndex === idx}
              >
                <span className="font-bold text-left text-[var(--foreground)]">{faq.question}</span>
                {openIndex === idx ? (
                  <ChevronUp className="text-[var(--primary-blue)] shrink-0 ml-4" size={20} />
                ) : (
                  <ChevronDown className="text-slate-400 shrink-0 ml-4" size={20} />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 pt-1 text-slate-600 leading-relaxed text-sm sm:text-base">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
