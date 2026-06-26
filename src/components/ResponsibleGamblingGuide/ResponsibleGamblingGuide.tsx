import React from 'react';
import { ShieldAlert, AlertTriangle, Phone, HandHeart } from 'lucide-react';

export default function ResponsibleGamblingGuide() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 bg-red-50 border-t border-red-100">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-6">
          <ShieldAlert className="text-red-600 w-10 h-10" />
          <h2 className="text-3xl md:text-4xl font-black text-red-950">Guia de Jogo Responsável</h2>
        </div>

        <p className="text-red-800 text-center text-lg mb-12 font-medium">
          A LusoJack promove o jogo responsável. Só destacamos operadores licenciados pelo SRIJ com ferramentas
          de proteção ao jogador e encorajamos todos a definir limites, conhecer os riscos e pedir ajuda se o
          jogo deixar de ser divertido.
        </p>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-red-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center font-bold text-red-700">
                18+
              </div>
              <h3 className="text-xl font-bold text-slate-900">Apenas Maiores de 18 Anos</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              O jogo online em Portugal é estritamente proibido para menores de 18 anos. É crime permitir que
              menores joguem. Os operadores licenciados pelo SRIJ são obrigados a verificar a idade durante o
              registo e antes de permitir depósitos ou apostas a dinheiro real.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-red-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="text-amber-500 w-8 h-8" />
              <h3 className="text-xl font-bold text-slate-900">Conheça os Riscos</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              O jogo deve ser uma forma de entretenimento, não uma forma de ganhar dinheiro ou resolver
              problemas financeiros. Defina limites de tempo e dinheiro, nunca tente recuperar perdas e só
              jogue com valores que possa perder. Se sentir que está a perder o controlo, pare imediatamente.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-red-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <HandHeart className="text-emerald-500 w-8 h-8" />
              <h3 className="text-xl font-bold text-slate-900">Ferramentas de Controlo</h3>
            </div>
            <p className="text-slate-600 leading-relaxed mb-4">
              Os casinos licenciados em Portugal devem disponibilizar ferramentas de jogo responsável. Verificamos
              que os operadores recomendados oferecem:
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
              <li>
                <strong>Limites de Depósito:</strong> Defina quanto pode depositar por dia, semana ou mês.
              </li>
              <li>
                <strong>Pausas Temporárias:</strong> Afaste-se do jogo por 24 horas até várias semanas.
              </li>
              <li>
                <strong>Autoexclusão:</strong> Bloqueie o acesso à conta por períodos prolongados junto do operador.
              </li>
              <li>
                <strong>Alertas de Sessão:</strong> Receba lembretes sobre o tempo que leva a jogar.
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-red-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Phone className="text-blue-500 w-8 h-8" />
              <h3 className="text-xl font-bold text-slate-900">Ajuda e Apoio</h3>
            </div>
            <p className="text-slate-600 leading-relaxed mb-4">
              Se sente que o jogo está a afetar a sua vida ou a de alguém próximo, existem recursos gratuitos e
              confidenciais em Portugal:
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
              <div>
                <p className="font-bold text-slate-800 mb-1">Linha Vida</p>
                <p className="text-slate-600 text-sm">Telefone: 1414 (24 horas)</p>
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-1">Jogo Responsável</p>
                <p className="text-slate-600 text-sm">
                  Web:{' '}
                  <a href="https://www.jogoresponsavel.pt" className="text-blue-600 hover:underline">
                    www.jogoresponsavel.pt
                  </a>
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-800 mb-1">SRIJ — Regulação de Jogos</p>
                <p className="text-slate-600 text-sm">
                  Web:{' '}
                  <a href="https://www.srij.turismodeportugal.pt" className="text-blue-600 hover:underline">
                    www.srij.turismodeportugal.pt
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
