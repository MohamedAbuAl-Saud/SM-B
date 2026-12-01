import React from 'react';
import { Language } from '../types';
import { ambitionsList } from '../data/portfolioData';
import { Target, CheckCircle2, Flame } from 'lucide-react';

interface GoalsVisionProps {
  language: Language;
}

export const GoalsVision: React.FC<GoalsVisionProps> = ({ language }) => {
  const t = {
    en: {
      kicker: '08 · AMBITIONS & ROADMAP',
      title: 'My Vision. My Mission. My Future.',
      subtitle: 'Eight foundational milestones guiding my continuous technical development and the SM future enterprise.',
      closingStatement: 'I am not competing with anyone else\'s timeline. I am building my own.',
      signature: 'MOHAMED ABU AL-SAUD IZZAT ABU AL-SAUD AL-KHOULI · SM'
    },
    ar: {
      kicker: '08 · الطموحات وخارطة المستقبل',
      title: 'رؤيتي. رسالتي. مستقبلي.',
      subtitle: 'ثمانية أهداف محورية توجه تطوري التقني المستمر وتضع الأساس لمشروع شركة SM المستقبلي.',
      closingStatement: 'أنا لا أنافس الجدول الزمني لأي شخص آخر، أنا أصنع مساري الخاص',
      signature: 'محمد أبو السعود عزت أبو السعود الخولي · هوية SM'
    }
  }[language];

  return (
    <section className="py-14 sm:py-16 bg-transparent relative border-t border-zinc-900 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-8">
          <span className="text-[11px] font-mono-data tracking-widest text-[#FF2638] uppercase font-bold">
            {t.kicker}
          </span>
          <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white mt-1.5">
            {t.title}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#9CA3AF] max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* Ambitions Grid (unboxed clean achievement numerals) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-10">
          {ambitionsList.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-xl cyber-glass-box flex items-baseline gap-3 group"
            >
              <span className="text-sm font-mono-data text-blue-400 font-extrabold shrink-0">
                {index < 9 ? `0${index + 1}` : index + 1}
              </span>

              <div>
                <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#FF2638] transition-colors leading-relaxed">
                  {language === 'en' ? item.en : item.ar}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cinematic Closing Statement Callout with AI-generated cyber trajectory background */}
        <div className="relative p-6 sm:p-10 rounded-2xl bg-black border border-[#FF2638]/40 text-center overflow-hidden shadow-[0_0_32px_rgba(255,38,56,0.16)] group">
          {/* AI-Generated Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/quote_timeline_cyber_bg_1794429108432.jpg"
              alt="Cyber Timeline Trajectory"
              className="w-full h-full object-cover object-center opacity-55 group-hover:opacity-65 transition-opacity duration-300"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-transparent to-black/85" />
          </div>

          <div className="relative z-10">
            <div className="w-10 h-10 mx-auto rounded-full bg-[#FF2638]/15 border border-blue-400/50 flex items-center justify-center mb-4 shadow-[0_0_16px_rgba(59,130,246,0.25)]">
              <Flame className="w-5 h-5 text-[#FF2638]" />
            </div>

            <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white tracking-tight max-w-3xl mx-auto leading-snug">
              "{t.closingStatement}"
            </h3>

            <div className="mt-4 text-[11px] font-mono-data text-blue-400 tracking-widest uppercase font-bold flex items-center justify-center gap-2">
              <span className="w-5 h-[1px] bg-[#FF2638]" />
              <span>{t.signature}</span>
              <span className="w-5 h-[1px] bg-[#FF2638]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
