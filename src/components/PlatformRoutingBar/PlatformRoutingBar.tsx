"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/about', label: 'Sobre' },
  { href: '/contact', label: 'Contacto' },
  { href: '/knowledge-base', label: 'Base de Conhecimento' },
  { href: '/faq', label: 'FAQ' },
];

export default function PlatformRoutingBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="w-full bg-white border-b border-[var(--card-border)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 outline-none focus:ring-2 focus:ring-[var(--primary-blue)] rounded">
              <Image
                src="/logo.png"
                alt="Logótipo LusoJack"
                width={180}
                height={48}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>
          <nav className="hidden lg:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[var(--foreground)] hover:text-[var(--primary-blue)] font-semibold transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-[var(--foreground)] hover:text-[var(--primary-blue)] focus:outline-none"
              aria-label="Abrir menu de navegação"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--card-border)] shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                onClick={toggleMenu}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-[var(--foreground)] hover:text-[var(--primary-blue)] hover:bg-[var(--light-gray)] rounded-md"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
