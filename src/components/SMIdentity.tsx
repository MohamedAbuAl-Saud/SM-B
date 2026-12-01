import React from 'react';
import { Language } from '../types';
import { SMLogo } from './SMLogo';
import { Heart, Shield, Infinity as InfinityIcon } from 'lucide-react';

interface SMIdentityProps {
  language: Language;
}

export const SMIdentity: React.FC<SMIdentityProps> = ({ language }) => {
  const t = {
    en: {
      kicker: 'SM · BRAND ORIGIN & MEANING',
      title: 'The Meaning Behind the SM Emblem',
      subtitle: 'More than two letters — SM is a covenant of gratitude, identity, and an enduring future entity.',
      sTitle: 'A Cherished Inspiration & Reason to Persist',
      sBadge: 'THE LETTER S · INSPIRATION',
      sDesc: 'Symbolizes an extraordinary, deeply cherished woman in my heart — my constant motivation and the true reason behind my persistence, resilience, and determination to keep moving forward.',
      mTitle: 'Mohamed — Craft, Ambition & Identity',
      mBadge: 'THE LETTER M · MOHAMED',
      mDesc: 'Represents the first initial of my name (Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli) — embodying personal responsibility, discipline, and continuous self-driven mastery in cybersecurity and technology.',
      unionBadge: 'UNIFIED ENTITY · PAST, PRESENT & FUTURE',
      unionTitle: 'S + M → SM',
      unionDesc: 'Together, these two initials united to form the SM emblem from the very beginning — advancing forward into the future and standing as an enduring, great entity.',
      legacyQuote: 'United as SM from the start, moving forward into the future to remain a lasting, great entity.',
    },
    ar: {
      kicker: 'SM · معنى الشعار وأصل الهوية',
      title: 'قصة ومعنى شعار SM',
      subtitle: 'أكثر من مجرد حرفين — شعار SM يجمع بين الوفاء لمن كانت سبب الاستمرار، والهوية التي تتجه بثبات نحو المستقبل.',
      sTitle: 'شخصية عظيمة وعزيزة على قلبي وسبب استمراري',
      sBadge: 'حرف S · الإلهام والاستمرار',
      sDesc: 'يرمز حرف S إلى شخصية عظيمة، أنثى عزيزة جداً على قلبي؛ كانت ولا تزال الدافع الأكبر وسبب استمراري وإصراري على المضي قدماً وتحدي الصعاب.',
      mTitle: 'Mohamed — الاسم والمسيرة والانضباط',
      mBadge: 'حرف M · محمد أبو السعود',
      mDesc: 'يرمز حرف M إلى أول حرف من اسمي (Mohamed — محمد أبو السعود عزت أبو السعود الخولي)، ليجسد الهوية الشخصية والاجتهاد المستمر وبناء المسيرة العلمية والعملية في مجال الأمن السيبراني.',
      unionBadge: 'كيان واحد · منذ البداية وإلى المستقبل',
      unionTitle: 'S + M ← SM',
      unionDesc: 'اجتمع الرمزان معاً ليتشكّل شعار SM منذ وقتٍ طويل، منفتحاً للأمام نحو المستقبل، مستمراً ليظل كياناً عظيماً راسخاً.',
      legacyQuote: 'اجتمع الشعار ليصبح SM منذ وقتٍ مضى وإلى الأمام في المستقبل، مستمراً ويظل كياناً عظيماً.',
    },
  }[language];

  return (
    <section id="sm-identity" className="py-24 bg-transparent relative border-t border-zinc-900 overflow-hidden">
      {/* Subtle radial red glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,38,56,0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header (no sparkles icon) */}
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-mono-data tracking-widest text-[#FF2638] uppercase font-bold">
            {t.kicker}
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#9CA3AF] max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* 3-Card Breakdown: S | SM Union | M */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Pure borderless typographic Letter S */}
          <div className="p-7 rounded-2xl cyber-glass-box flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span
                  className="text-6xl font-extrabold font-display leading-none text-white group-hover:text-[#FF2638] transition-colors select-none"
                  style={{ textShadow: '0 0 24px rgba(255, 38, 56, 0.35)' }}
                >
                  S
                </span>
                <div className="w-10 h-10 rounded-full bg-[#FF2638]/10 border border-[#FF2638]/30 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-[#FF2638]" />
                </div>
              </div>

              <div className="text-[11px] font-mono-data text-[#FF2638] font-bold tracking-wider uppercase mb-2">
                {t.sBadge}
              </div>
              <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                {t.sTitle}
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {t.sDesc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-900 flex items-center gap-2 text-[11px] font-mono-data text-[#FF2638]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638]" />
              <span>{language === 'en' ? 'HEART & CONTINUITY' : 'الدافع والاستمرار'}</span>
            </div>
          </div>

          {/* Center Card: Unified SM Emblem */}
          <div className="p-7 rounded-2xl cyber-glass-box border-[#FF2638]/40 flex flex-col items-center text-center justify-between relative overflow-hidden group">
            <div
              className="absolute inset-0 pointer-events-none opacity-60"
              style={{ background: 'radial-gradient(circle at 50% 30%, rgba(255,38,56,0.12) 0%, transparent 68%)' }}
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-5">
                <div className="w-24 h-24 rounded-full bg-black border-2 border-[#FF2638] p-2 flex items-center justify-center shadow-[0_0_32px_rgba(255,38,56,0.35)]">
                  <SMLogo size="lg" className="!w-full !h-full" />
                </div>
              </div>

              <div className="text-[11px] font-mono-data text-[#FF2638] font-bold tracking-widest uppercase mb-2">
                {t.unionBadge}
              </div>

              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono-data mb-3" dir="ltr">
                S <span className="text-[#FF2638]">+</span> M <span className="text-[#FF2638]">=</span>{' '}
                <span className="text-[#FF2638]">SM</span>
              </div>

              <p className="text-sm text-[#D1D5DB] leading-relaxed">
                {t.unionDesc}
              </p>
            </div>

            <div className="relative z-10 w-full mt-6 pt-4 border-t border-zinc-900 flex items-center justify-center gap-2 text-xs font-mono-data text-white font-semibold">
              <InfinityIcon className="w-4 h-4 text-[#FF2638]" />
              <span>{language === 'en' ? 'ENDURING ENTITY' : 'كيان عظيم ومستمر'}</span>
            </div>
          </div>

          {/* Card 3: Pure borderless typographic Letter M */}
          <div className="p-7 rounded-2xl cyber-glass-box flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span
                  className="text-6xl font-extrabold font-display leading-none text-[#FF2638] select-none"
                  style={{ textShadow: '0 0 24px rgba(255, 38, 56, 0.4)' }}
                >
                  M
                </span>
                <div className="w-10 h-10 rounded-full bg-[#FF2638]/10 border border-[#FF2638]/30 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#FF2638]" />
                </div>
              </div>

              <div className="text-[11px] font-mono-data text-[#FF2638] font-bold tracking-wider uppercase mb-2">
                {t.mBadge}
              </div>
              <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                {t.mTitle}
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {t.mDesc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-900 flex items-center gap-2 text-[11px] font-mono-data text-[#FF2638]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638]" />
              <span>{language === 'en' ? 'MOHAMED · CYBERSECURITY' : 'محمد · الأمن السيبراني'}</span>
            </div>
          </div>
        </div>

        {/* Bottom Legacy Banner */}
        <div className="mt-8 p-6 sm:p-8 rounded-2xl cyber-glass-box border-[#FF2638]/35 text-center">
          <p className="text-base sm:text-xl font-bold text-white leading-relaxed max-w-3xl mx-auto">
            "{t.legacyQuote}"
          </p>
        </div>
      </div>
    </section>
  );
};
