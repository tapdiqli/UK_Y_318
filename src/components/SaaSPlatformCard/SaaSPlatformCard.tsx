"use client";

import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Star, StarHalf, ShieldCheck, ArrowRight, Award } from 'lucide-react';
import { calculateSaaSRating } from '@/utils/ratingLogic';

interface SaaSPlatformCardProps {
  rankIndex?: number;
}

const BRAND_NAME = 'BWIN';
const OFFER_TEXT = 'Joga 10€ Ganha 100 Rodadas Grátis';
const PARTNER_URL = 'https://www.bwin.pt/pt/sports';

function CardContent({ rankIndex = 0 }: SaaSPlatformCardProps) {
  const searchParams = useSearchParams();
  const gclid = searchParams.get('gclid');
  const linkUrl = gclid
    ? `${PARTNER_URL}${gclid}`
    : PARTNER_URL;

  const { score, stars } = calculateSaaSRating(rankIndex);

  const renderStars = () => {
    const starElements = [];
    const fullStars = Math.floor(stars);
    const hasHalfStar = stars % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      starElements.push(<Star key={`full-${i}`} size={14} className="fill-amber-400 text-amber-400" />);
    }

    if (hasHalfStar) {
      starElements.push(<StarHalf key="half" size={14} className="fill-amber-400 text-amber-400" />);
    }

    const emptyStars = 5 - Math.ceil(stars);
    for (let i = 0; i < emptyStars; i++) {
      starElements.push(<Star key={`empty-${i}`} size={14} className="text-gray-300" />);
    }

    return starElements;
  };

  return (
    <Link
      href={linkUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="block hover:no-underline group"
    >
      <div className="bg-white rounded-xl border border-[var(--card-border)] shadow-sm group-hover:shadow-lg transition-shadow duration-300 overflow-hidden relative flex flex-col md:flex-row md:min-h-0">
        <div className="absolute top-0 left-0 bg-[var(--primary-blue)] text-white text-[10px] font-bold px-2.5 py-1 rounded-br-md flex items-center gap-1 z-10">
          <Award size={12} />
          Editor&apos;s Choice
        </div>

        {/* Left Column: Brand Logo */}
        <div className="p-5 md:p-4 md:pt-5 flex md:flex-col items-center justify-between md:justify-center md:w-[28%] border-b md:border-b-0 md:border-r border-[var(--card-border)] bg-[var(--light-gray)]">
          <div className="rounded-lg overflow-hidden flex items-center justify-center w-36 h-16 md:w-40 md:h-[4.5rem]">
            <Image
              src="/bwin.png"
              alt="Logótipo BWIN"
              width={160}
              height={72}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="block md:hidden bg-white rounded-lg px-3 py-1.5 border border-[var(--card-border)] text-center shadow-sm group-hover:border-blue-200 transition-colors">
            <div className="text-2xl font-black text-[var(--primary-blue)] leading-none mb-0.5">{score}</div>
            <div className="flex justify-center gap-0.5">{renderStars()}</div>
          </div>
        </div>

        {/* Middle Column: Brand & Bonus */}
        <div className="p-3 md:p-4 md:w-[40%] flex flex-col justify-center border-b md:border-b-0 md:border-r border-[var(--card-border)]">
          <h3 className="hidden md:block text-lg md:text-xl font-black text-[var(--foreground)] mb-0.5">
            {BRAND_NAME}
          </h3>
          <div className="hidden md:flex items-center gap-1 mb-2">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span className="text-xs font-semibold text-emerald-600">Licenciado SRIJ</span>
          </div>
          <div className="bg-blue-100 text-[var(--primary-blue)] text-xs md:text-sm font-extrabold py-1.5 px-3 rounded-md border border-blue-200 leading-snug">
            {OFFER_TEXT}
          </div>
        </div>

        {/* Right Column: Rating & CTA */}
        <div className="p-3 md:p-4 md:w-[32%] flex flex-col justify-center items-stretch bg-blue-50/30 gap-2">
          <div className="hidden md:block bg-white rounded-lg px-3 py-1.5 border border-[var(--card-border)] text-center shadow-sm group-hover:border-blue-200 transition-colors">
            <div className="text-2xl font-black text-[var(--primary-blue)] leading-none mb-0.5">{score}</div>
            <div className="flex justify-center gap-0.5">{renderStars()}</div>
          </div>
          <div className="w-full bg-[var(--primary-blue)] group-hover:bg-[var(--primary-blue-hover)] text-white font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm group-hover:shadow-md text-sm md:text-base">
            Reclamar Bónus
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function SaaSPlatformCard({ rankIndex = 0 }: SaaSPlatformCardProps) {
  return (
    <section id="showcase" className="w-full py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <Suspense fallback={<div className="h-[220px] bg-slate-50 rounded-xl animate-pulse"></div>}>
          <CardContent rankIndex={rankIndex} />
        </Suspense>
      </div>
    </section>
  );
}
