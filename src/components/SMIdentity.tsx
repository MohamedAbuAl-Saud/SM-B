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
      kicker: '01 · SM STORY & CORE IDENTITY',
      title: 'The Story & Meaning Behind SM',
      subtitle: 'More than two letters — SM is the foundational identity uniting gratitude, perseverance, and an enduring future entity.',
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
      kicker: '01 · قصة SM وأصل الهوية الأساسي',
      title: 'قصة ومعنى شعار SM',
      subtitle: 'أكثر من مجرد حرفين — شعار SM هو الكيان الأساسي الذي يجمع بين الوفاء لمن كانت سبب الاستمرار، والهوية المتجهة بثبات نحو المستقبل.',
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
    <section
      id="sm-identity"
      aria-label="Story and Meaning of SM"
      className="py-14 sm:py-16 bg-transparent relative border-t border-zinc-900 overflow-hidden"
    >
      <article itemScope itemType="https://schema.org/Article">
        <meta itemProp="headline" content={t.title} />
        <meta itemProp="author" content="Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli" />

        {/* Subtle dual-tone red + faint blue ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,38,56,0.07) 0%, rgba(59,130,246,0.04) 45%, transparent 72%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-10">
            <span className="text-[11px] font-mono-data tracking-widest text-[#FF2638] uppercase font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span>{t.kicker}</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white mt-1.5">
              {t.title}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF] max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          {/* 3-Card Breakdown: S | SM Union | M */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch" itemProp="articleBody">
            {/* Card 1: Pure borderless typographic Letter S */}
            <div className="p-5 sm:p-6 rounded-2xl cyber-glass-box flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span
                    className="text-4xl sm:text-5xl font-extrabold font-display leading-none text-white group-hover:text-[#FF2638] transition-colors select-none"
                    style={{ textShadow: '0 0 20px rgba(255, 38, 56, 0.35)' }}
                  >
                    S
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#FF2638]/10 border border-[#FF2638]/30 flex items-center justify-center">
                    <Heart className="w-3.5 h-3.5 text-[#FF2638]" />
                  </div>
                </div>

                <div className="text-[10px] font-mono-data text-[#FF2638] font-bold tracking-wider uppercase mb-1.5">
                  {t.sBadge}
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {t.sTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {t.sDesc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center gap-2 text-[10px] font-mono-data text-[#FF2638]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638]" />
                <span>{language === 'en' ? 'HEART & CONTINUITY' : 'الدافع والاستمرار'}</span>
              </div>
            </div>

            {/* Center Card: Unified SM Emblem */}
            <div className="p-5 sm:p-6 rounded-2xl cyber-glass-box border-[#FF2638]/40 flex flex-col items-center text-center justify-between relative overflow-hidden group">
              <div
                className="absolute inset-0 pointer-events-none opacity-60"
                style={{
                  background:
                    'radial-gradient(circle at 50% 25%, rgba(59,130,246,0.08) 0%, rgba(255,38,56,0.09) 40%, transparent 72%)',
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="relative mb-4">
                  <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white border border-blue-400/50 p-1 flex items-center justify-center shadow-[0_0_24px_rgba(255,38,56,0.28),0_0_16px_rgba(59,130,246,0.22)] overflow-hidden">
                    <SMLogo size="lg" className="!w-full !h-full" />
                  </div>
                </div>

                <div className="text-[10px] font-mono-data text-blue-400 font-bold tracking-widest uppercase mb-1.5">
                  {t.unionBadge}
                </div>

                <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-mono-data mb-2" dir="ltr">
                  S <span className="text-[#FF2638]">+</span> M <span className="text-blue-400">=</span>{' '}
                  <span className="text-[#FF2638]">SM</span>
                </div>

                <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
                  {t.unionDesc}
                </p>
              </div>

              <div className="relative z-10 w-full mt-4 pt-3 border-t border-zinc-900 flex items-center justify-center gap-2 text-[11px] font-mono-data text-white font-semibold">
                <InfinityIcon className="w-3.5 h-3.5 text-blue-400" />
                <span>{language === 'en' ? 'ENDURING ENTITY' : 'كيان عظيم ومستمر'}</span>
              </div>
            </div>

            {/* Card 3: Pure borderless typographic Letter M */}
            <div className="p-5 sm:p-6 rounded-2xl cyber-glass-box flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span
                    className="text-4xl sm:text-5xl font-extrabold font-display leading-none text-[#FF2638] select-none"
                    style={{ textShadow: '0 0 20px rgba(255, 38, 56, 0.4)' }}
                  >
                    M
                  </span>
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                    <Shield className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                </div>

                <div className="text-[10px] font-mono-data text-blue-400 font-bold tracking-wider uppercase mb-1.5">
                  {t.mBadge}
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {t.mTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {t.mDesc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center gap-2 text-[10px] font-mono-data text-blue-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>{language === 'en' ? 'MOHAMED · CYBERSECURITY' : 'محمد · الأمن السيبراني'}</span>
              </div>
            </div>
          </div>

          {/* Bottom Legacy Banner */}
          <div className="mt-5 p-4 sm:p-5 rounded-2xl cyber-glass-box border-blue-500/25 text-center">
            <p className="text-sm sm:text-base font-bold text-white leading-relaxed max-w-3xl mx-auto">
              "{t.legacyQuote}"
            </p>
          </div>
        </div>
      </article>
    </section>
  );
};
