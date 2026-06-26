import React from 'react';
import { BookOpen, CreditCard, Gift, Shield, Smartphone, Trophy } from 'lucide-react';

const articles = [
  {
    icon: <Shield className="text-[var(--primary-blue)] w-6 h-6" />,
    title: 'Licenciamento SRIJ em Portugal',
    summary:
      'Saiba porque a licença SRIJ é essencial, como verificar um operador e que proteções os casinos legais devem oferecer aos jogadores portugueses.',
    body: [
      'Todo o casino online que opera legalmente em Portugal deve possuir licença emitida pelo SRIJ (Serviço de Regulação e Inspeção de Jogos). Esta licença garante que o operador cumpre regras de jogo justo, combate ao branqueamento de capitais, publicidade responsável e proteção ao jogador.',
      'Pode verificar a licença no site oficial do SRIJ. Confirme o nome do operador, o número de licença e o estado ativo antes de se registar ou depositar.',
      'Operadores licenciados devem disponibilizar ferramentas de jogo responsável, termos claros e mecanismos de reclamação regulados.',
    ],
  },
  {
    icon: <Gift className="text-emerald-500 w-6 h-6" />,
    title: 'Como Funcionam os Bónus de Boas-Vindas',
    summary:
      'Guia prático sobre bónus de depósito, rodadas grátis, requisitos de apostas, peso por jogo e prazos de validade.',
    body: [
      'Os bónus de boas-vindas podem aumentar o saldo inicial, mas incluem sempre condições. O fator mais importante é o requisito de apostas — quantas vezes precisa de apostar o bónus (e por vezes o depósito) antes de levantar ganhos.',
      'Verifique a contribuição de cada jogo. As slots costumam contar 100%, enquanto roleta, blackjack e casino ao vivo podem contribuir menos ou estar excluídos.',
      'Leia sempre os termos completos: limite de aposta com bónus ativo, prazo de validade e tetos de levantamento aplicáveis a rodadas grátis.',
    ],
  },
  {
    icon: <CreditCard className="text-amber-500 w-6 h-6" />,
    title: 'Depósitos, Levantamentos e Métodos de Pagamento',
    summary:
      'Compare MB Way, Multibanco, cartões, carteiras digitais e transferências bancárias nos casinos portugueses.',
    body: [
      'Os casinos licenciados em Portugal aceitam normalmente MB Way, Multibanco, cartões de débito Visa/Mastercard, PayPal, Skrill, Neteller e transferência bancária. Os métodos disponíveis variam por operador.',
      'Os levantamentos dependem do método escolhido e do operador. MB Way e carteiras digitais tendem a ser mais rápidos; transferências bancárias podem demorar vários dias úteis. O primeiro levantamento exige verificação de identidade (KYC).',
      'Confirme limites mínimos e máximos, eventuais comissões e se o método de levantamento deve coincidir com o de depósito.',
    ],
  },
  {
    icon: <Trophy className="text-purple-500 w-6 h-6" />,
    title: 'Tipos de Jogos de Casino Online',
    summary:
      'Slots, roleta, blackjack, baccarat e casino ao vivo — o que esperar de cada categoria.',
    body: [
      'As slots online são o jogo mais popular, com temas variados, funcionalidades de bónus e RTP (Return to Player) diferentes. Consulte sempre o RTP e a volatilidade na ficha do jogo.',
      'Jogos de mesa como blackjack e roleta existem em versões RNG e ao vivo. O casino ao vivo transmite dealers reais; as versões RNG usam geradores certificados.',
      'Game shows e jogos instantâneos ganharam popularidade. Trate-os como entretenimento e aplique os mesmos limites de orçamento que a qualquer outro jogo.',
    ],
  },
  {
    icon: <Smartphone className="text-pink-500 w-6 h-6" />,
    title: 'Jogar no Telemóvel e Tablet',
    summary:
      'Como comparar browser mobile e apps de casino em iOS e Android em Portugal.',
    body: [
      'A maioria dos casinos portugueses funciona bem no browser mobile sem instalação. Sites responsivos permitem registar, depositar, reclamar bónus e jogar em qualquer lugar.',
      'Alguns operadores oferecem apps dedicadas para iOS ou Android. Apps e sites mobile devem manter a mesma licença SRIJ, opções de pagamento e controlos de jogo responsável.',
      'Use ligações seguras, ative bloqueio no dispositivo e nunca partilhe credenciais. Defina limites de depósito antes de jogar no telemóvel.',
    ],
  },
  {
    icon: <BookOpen className="text-teal-500 w-6 h-6" />,
    title: 'Ferramentas de Jogo Responsável',
    summary:
      'Limites de depósito, pausas, autoexclusão, alertas de sessão e recursos de apoio em Portugal.',
    body: [
      'Operadores licenciados pelo SRIJ devem oferecer ferramentas para gerir o jogo: limites de depósito, limites de perda, temporizadores de sessão e alertas de tempo de jogo.',
      'Pausas temporárias permitem afastar-se por dias ou semanas. A autoexclusão bloqueia o acesso por períodos mais longos diretamente junto do operador.',
      'Se precisar de apoio, contacte a Linha Vida (1414) ou visite jogoresponsavel.pt. O jogo nunca deve prejudicar as suas finanças, relações ou bem-estar.',
    ],
  },
];

export default function KnowledgeBaseContent() {
  return (
    <div className="grid gap-8">
      {articles.map((article) => (
        <article
          key={article.title}
          className="rounded-xl border border-[var(--card-border)] bg-white p-6 md:p-8 shadow-sm"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="rounded-lg bg-[var(--light-gray)] p-3 shrink-0">{article.icon}</div>
            <div>
              <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">{article.title}</h2>
              <p className="text-slate-600 leading-relaxed">{article.summary}</p>
            </div>
          </div>
          <div className="space-y-3 pl-0 md:pl-[4.25rem]">
            {article.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-slate-600 leading-relaxed text-sm md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
