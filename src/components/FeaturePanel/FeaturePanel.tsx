'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { StarIcon, CheckIcon, AwardIcon } from '../Icons/Icons';

interface FeaturePanelProps {
  brandName: string;
  bonusText: string;
  pros: string[];
  features: string[];
  ctaUrl: string;
}

export default function FeaturePanel({ brandName, bonusText, pros, features, ctaUrl }: FeaturePanelProps) {
  const [rating, setRating] = useState(10.0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRating((prev) => {
        if (prev <= 9.5) {
          clearInterval(timer);
          return 9.5;
        }
        return Number((prev - 0.1).toFixed(1));
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  // Calculate stars based on rating logic:
  // <=3 is 5 stars, <=7 is 4.5 stars, else 4 stars.
  // Note: The instruction says "start at 10, decrease by 0.1 until 9.5. Stars: <=3 is 5 stars, <=7 is 4.5 stars, else 4 stars."
  // This logic seems a bit disconnected from the 9.5-10 rating, but I will implement exactly as requested.
  // Assuming the condition refers to the rating value itself. Since rating is always >= 9.5, it will fall into "else 4 stars".
  // Let's implement a function for this.
  const getStars = (r: number) => {
    if (r <= 3) return { full: 5, half: false };
    if (r <= 7) return { full: 4, half: true };
    return { full: 4, half: false };
  };

  const stars = getStars(rating);

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
      
      <div className="flex flex-col lg:flex-row">
        {/* Left Column: Brand & Rating */}
        <div className="p-6 lg:p-8 lg:w-1/3 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-100 bg-gray-50/50">
          <div className="w-32 h-32 relative mb-4 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-4">
            <Image src="/logo.svg" alt={`${brandName} Logo`} fill className="object-contain p-2" />
          </div>
          <h2 className="text-2xl font-bold font-lato text-gray-900 mb-2">{brandName}</h2>
          
          <div className="flex items-center space-x-1 mb-2 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold border border-yellow-100">
            <AwardIcon className="w-4 h-4 mr-1" />
            Editor's Choice
          </div>

          <div className="flex items-center mt-2">
            <span className="text-3xl font-black text-blue-600 mr-3 w-16 text-center">{rating.toFixed(1)}</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => {
                if (i < stars.full) {
                  return <StarIcon key={i} filled={true} />;
                } else if (i === stars.full && stars.half) {
                  return <StarIcon key={i} half={true} />;
                } else {
                  return <StarIcon key={i} filled={false} />;
                }
              })}
            </div>
          </div>
        </div>

        {/* Middle Column: Details */}
        <div className="p-6 lg:p-8 lg:w-1/3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-100">
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Exclusive Offer</h3>
            <p className="text-xl font-bold text-gray-900 leading-tight">{bonusText}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Why choose us</h3>
            <ul className="space-y-2">
              {pros.map((pro, index) => (
                <li key={index} className="flex items-start">
                  <CheckIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{pro}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Features & CTA */}
        <div className="p-6 lg:p-8 lg:w-1/3 flex flex-col justify-between bg-gray-50/30">
          <div className="mb-6">
             <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Key Features</h3>
             <div className="flex flex-wrap gap-2">
               {features.map((feature, index) => (
                 <span key={index} className="bg-white border border-gray-200 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-md shadow-sm">
                   {feature}
                 </span>
               ))}
             </div>
          </div>
          
          <div className="mt-auto flex flex-col space-y-3">
            <Link href={ctaUrl} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-4 rounded-lg font-bold text-lg transition-colors shadow-md">
              Claim Offer Now
            </Link>
            <p className="text-xs text-center text-gray-500">Secure & encrypted. Cancel anytime.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
