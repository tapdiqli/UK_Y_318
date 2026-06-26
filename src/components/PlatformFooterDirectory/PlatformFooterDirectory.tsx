import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const pageLinks = [
  { href: '/', label: 'Início' },
  { href: '/about', label: 'Sobre' },
  { href: '/contact', label: 'Contacto' },
  { href: '/knowledge-base', label: 'Base de Conhecimento' },
  { href: '/faq', label: 'FAQ' },
];

const legalLinks = [
  { href: '/terms', label: 'Termos' },
  { href: '/privacy', label: 'Privacidade' },
];

const regulatorySigns = [
  {
    href: 'https://www.srij.turismodeportugal.pt/',
    src: '/signs/srij.png',
    alt: 'SRIJ — Serviço de Regulação e Inspeção de Jogos',
    width: 120,
    height: 48,
  },
  {
    href: 'https://www.ibas-uk.com/',
    src: '/signs/ibas.png',
    alt: 'IBAS — Independent Betting Adjudication Service',
    width: 100,
    height: 40,
  },
  {
    href: 'https://www.begambleaware.org/',
    src: '/signs/begambleaware.png',
    alt: 'BeGambleAware.org',
    width: 140,
    height: 36,
  },
  {
    href: 'https://www.gamcare.org.uk/',
    src: '/signs/gamcare.png',
    alt: 'GamCare',
    width: 120,
    height: 40,
  },
];

export default function PlatformFooterDirectory() {
  return (
    <footer className="w-full bg-[var(--foreground)] text-white pt-16 pb-8 px-4 sm:px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-800 rounded-lg p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center font-black text-xl flex-shrink-0">
              18+
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Jogo Responsável</h3>
              <p className="text-slate-400 text-sm">
                Jogue com moderação. Para ajuda, contacte a Linha Vida (1414) ou visite jogoresponsavel.pt.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <Link
              href="https://www.jogoresponsavel.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-slate-900 px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-slate-200 transition-colors"
            >
              Obter Ajuda
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="Logótipo LusoJack"
                width={160}
                height={42}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Análises e comparações independentes de casinos online em Portugal. Ajudamos jogadores a encontrar
              operadores licenciados pelo SRIJ com bónus justos e proteção reforçada. Apenas +18.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Páginas</h4>
            <ul className="space-y-2.5 text-sm">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 pb-8">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {regulatorySigns.map((sign) => (
              <Link
                key={sign.src}
                href={sign.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src={sign.src}
                  alt={sign.alt}
                  width={sign.width}
                  height={sign.height}
                  className="h-8 md:h-9 w-auto object-contain"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} LusoJack. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm flex-wrap justify-center">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-slate-500 hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
