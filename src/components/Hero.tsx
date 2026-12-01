import React, { useState } from 'react';
import { Language } from '../types';
import { Terminal, Shield, ArrowDown, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const [bgError, setBgError] = useState(false);
  const heroBgSrc = bgError ? '/src/assets/images/hero_cyber_command_1794421079904.jpg' : '/SM.jpg';

  const t = {
    en: {
      kicker: 'CYBERSECURITY RESEARCHER · RED TEAM · CYBER SECURITY SM',
      fullName: 'Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli',
      title: 'Cybersecurity Student | Aspiring Penetration Tester (Mohamed Abualsaud SM)',
      bio: 'I am Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli (Mohamed Abualsaud SM) — a cybersecurity researcher with five years of continuous self-driven learning, practical exploration, and technical development. Focused primarily on Red Team operations, ethical hacking, and penetration testing, while developing knowledge of Blue Team security and defensive practices.',
      educationNote: 'Learning through educational resources and training materials associated with Google, Egypt\'s Ministry of Communications and Information Technology, IBM, and Cisco Networking Academy.',
      metaInfo: ['16 Years Old', 'Egypt', 'General Secondary / Baccalaureate', '5 Years Continuous Learning', 'Red Team & PenTesting Focus'],
      ctaCerts: 'View Official Certifications',
      ctaJourney: 'Explore Learning Journey',
      scrollPrompt: 'Scroll down to explore',
    },
    ar: {
      kicker: 'باحث أمني · عمليات الفريق الأحمر · CYBER SECURITY SM',
      fullName: 'محمد أبو السعود عزت أبو السعود الخولي',
      title: 'طالب أمن سيبراني | مختبر اختراق طموح (Mohamed Abualsaud SM)',
      bio: 'أنا محمد أبو السعود عزت أبو السعود الخولي (Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli / محمد أبو السعود SM) — متعلم وباحث في مجال الأمن السيبراني مع خمس سنوات من التعلم الذاتي المستمر، والاستكشاف العملي، والتطوير التقني. أركز بشكل أساسي على عمليات الفريق الأحمر (Red Team)، والقرصنة الأخلاقية، واختبار الاختراق، مع بناء معرفة متينة بممارسات الفريق الأزرق والأمن الدفاعي.',
      educationNote: 'يتعلم من خلال موارد ومواد تعليمية وتدريبية مرتبطة بشركة جوجل، ووزارة الاتصالات وتكنولوجيا المعلومات المصرية، وآي بي إم، وأكاديمية سيسكو للشبكات.',
      metaInfo: ['١٦ عاماً', 'مصر', 'الثانوية العامة / البكالوريا المصرية', '٥ سنوات من التعلم المستمر', 'تركيز على الفريق الأحمر'],
      ctaCerts: 'عرض الشهادات الرسمية',
      ctaJourney: 'استكشف مسيرة التعلم',
      scrollPrompt: 'مرر للأسفل للاستكشاف',
    }
  }[language];

  return (
    <section id="home" className="relative py-20 sm:py-24 flex items-center pt-20 pb-14 overflow-hidden bg-black">
      {/* Full-width, full-height Homepage Background Image: SM.jpg */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgSrc}
          alt="Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli - Mohamed Abualsaud SM Cybersecurity"
          onError={() => {
            if (!bgError) setBgError(true);
          }}
          className="w-full h-full object-cover object-[78%_center] xl:object-[82%_center] filter brightness-85 contrast-105"
          fetchPriority="high"
          decoding="async"
        />
        
        {/* Sleek pure-black atmospheric gradients for crystal-clear readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 via-45% to-transparent max-w-4xl rtl:bg-gradient-to-l" />
        <div
          className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,38,56,0.1) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/3 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Clear typographic hierarchy */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            
            {/* Minimalist Kicker */}
            <div className="inline-flex items-center gap-2 self-start text-xs font-mono-data tracking-wider text-[#FF2638] uppercase font-bold">
              <span className="w-2 h-2 rounded-full bg-[#FF2638] shadow-[0_0_8px_#FF2638]" />
              <span>{t.kicker}</span>
            </div>

            {/* Main Name with the rest after Mohamed in Cyber Red #FF2638 */}
            <div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                {language === 'en' ? (
                  <>
                    MOHAMED <span className="text-[#FF2638]">ABU AL-SAUD EZZAT</span>
                  </>
                ) : (
                  <>
                    محمد <span className="text-[#FF2638]">أبو السعود عزت</span>
                  </>
                )}
              </h1>
              <p className="mt-1.5 text-[11px] sm:text-xs font-mono-data text-blue-300/85 tracking-wide">
                {t.fullName}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-[#FF2638]/15 border border-[#FF2638]/40 text-[11px] font-mono-data font-bold text-[#FF2638] shadow-[0_0_10px_rgba(255,38,56,0.22)]">
                  @A_Y_TR
                </span>
                <span className="px-3 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] font-mono-data font-bold text-blue-400">
                  {language === 'en' ? 'SM Team Leader' : 'قائد تيم SM'}
                </span>
              </div>
              <p className="mt-2.5 text-base sm:text-xl font-medium text-[#FF2638] flex items-center gap-2">
                <Terminal className="w-4 h-4 shrink-0 text-blue-400" />
                <span>{t.title}</span>
              </p>
            </div>

            {/* Complete Uncropped Artwork Showcase on Mobile / Tablets */}
            <div className="lg:hidden w-full my-2 rounded-2xl overflow-hidden border border-[#FF2638]/40 shadow-[0_0_25px_rgba(255,38,56,0.25)] bg-black relative">
              <div className="relative aspect-[16/9] w-full bg-black">
                <img
                  src={heroBgSrc}
                  alt="Mohamed Abu Al-Saud Ezzat (SM) - Official Identity"
                  className="w-full h-full object-contain sm:object-cover bg-black"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="px-3.5 py-2 bg-zinc-950 border-t border-zinc-900 flex items-center justify-between text-[11px] font-mono-data text-[#9CA3AF]">
                <span className="text-[#FF2638] font-bold">SM · CYBERSECURITY</span>
                <span className="text-white text-[10px]">
                  {language === 'en' ? 'Official Visual Identity' : 'الهوية البصرية الرسمية'}
                </span>
              </div>
            </div>

            {/* Clean unboxed metadata strip without square boxes */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF] font-mono-data">
              {t.metaInfo.map((info, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-white/90">{info}</span>
                  {idx < t.metaInfo.length - 1 && <span className="text-[#FF2638]">·</span>}
                </React.Fragment>
              ))}
            </div>

            {/* Biography */}
            <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-2xl font-normal">
              {t.bio}
            </p>

            {/* Educational Background Note */}
            <div className="text-[11px] sm:text-xs text-[#9CA3AF] leading-relaxed max-w-2xl">
              <span className="text-white font-semibold">
                {language === 'en' ? 'Education & Training: ' : 'التعليم والتدريب: '}
              </span>
              {t.educationNote}
            </div>

            {/* Action Buttons: Certifications & Journey */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#certifications"
                className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-white bg-[#FF2638] hover:bg-[#8D101F] shadow-[0_0_16px_rgba(255,38,56,0.3)] hover:shadow-[0_0_24px_rgba(255,38,56,0.5)] transition-all duration-200 flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                <span>{t.ctaCerts}</span>
              </a>

              <a
                href="#journey"
                className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-white bg-black/80 hover:bg-zinc-900 border border-blue-500/30 hover:border-blue-400/70 transition-all duration-200 flex items-center gap-2 backdrop-blur-sm"
              >
                <span>{t.ctaJourney}</span>
                <ArrowUpRight className="w-4 h-4 text-blue-400" />
              </a>
            </div>

            {/* Direct Official Channels: GitHub, TryHackMe, Telegram, TikTok, WhatsApp */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <span className="text-xs font-mono-data text-[#9CA3AF]">
                {language === 'en' ? 'CHANNELS:' : 'القنوات المباشرة:'}
              </span>

              {/* GitHub */}
              <a
                href="https://github.com/mohamedabual-saud"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.25)] transition-all flex items-center justify-center p-2 overflow-hidden"
                title="GitHub: mohamedabual-saud"
                aria-label="GitHub Profile"
              >
                <img src="/icons/github.svg" alt="GitHub Logo" className="w-full h-full object-contain rounded-full" />
              </a>

              {/* TryHackMe */}
              <a
                href="https://tryhackme.com/p/Mohamed.Abu.AlSaud?utm_campaign=social_share&utm_medium=social&utm_content=profile&utm_source=copy&cardVersion=ac1eb3e5113b&share_date=2026-11-15&sharerId=66d6345933235c9be06c4746"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3.5 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#FF2638] hover:shadow-[0_0_15px_rgba(255,38,56,0.35)] text-xs font-mono-data text-white flex items-center gap-2 transition-all"
                title="TryHackMe: Mohamed.Abu.AlSaud"
                aria-label="TryHackMe Profile"
              >
                <span className="w-6 h-6 rounded-full bg-black border border-[#FF2638]/40 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                  <img src="/icons/tryhackme.svg" alt="TryHackMe Logo" className="w-full h-full object-contain" />
                </span>
                <span className="font-bold text-[#FF2638]">TryHackMe</span>
              </a>

              {/* Telegram */}
              <a
                href="https://t.me/A_Y_TR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#229ED9] hover:shadow-[0_0_15px_rgba(34,158,217,0.35)] transition-all flex items-center justify-center p-2 overflow-hidden"
                title="Telegram: @A_Y_TR"
                aria-label="Telegram Channel"
              >
                <img src="/icons/telegram.svg" alt="Telegram Logo" className="w-full h-full object-contain rounded-full" />
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@a_y_tr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#FF2638] hover:shadow-[0_0_15px_rgba(255,38,56,0.35)] transition-all flex items-center justify-center p-2 overflow-hidden"
                title="TikTok: @a_y_tr"
                aria-label="TikTok Profile"
              >
                <img src="/icons/tiktok.svg" alt="TikTok Logo" className="w-full h-full object-contain rounded-full" />
              </a>

              {/* WhatsApp exact identifier with real circular logo */}
              <div
                className="h-10 px-3.5 rounded-full bg-zinc-950 border border-zinc-800 hover:border-emerald-500/60 hover:shadow-[0_0_15px_rgba(16,185,129,0.25)] text-xs font-mono-data text-[#9CA3AF] flex items-center gap-2 transition-all"
                title="WhatsApp: @A_Y_TRMS"
              >
                <span className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                  <img src="/icons/whatsapp.svg" alt="WhatsApp Logo" className="w-full h-full object-contain" />
                </span>
                <span className="text-white">@A_Y_TRMS</span>
              </div>
            </div>

          </div>

          {/* Right Column: Kept completely open so the background artwork (Mohamed's real face, hoodie, and glowing SM emblem) shines unhindered! */}
          <div className="lg:col-span-4 hidden lg:block" />

        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs font-mono-data text-[#9CA3AF] hover:text-[#FF2638] transition-colors group"
          >
            <span>{t.scrollPrompt}</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#FF2638]" />
          </a>
        </div>

      </div>

      {/* Cyber Ticker Bar at the bottom of the Hero section */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/85 backdrop-blur-md border-t border-[#FF2638]/30 py-2 overflow-hidden select-none">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex items-center gap-8 text-xs font-mono-data text-[#9CA3AF]">
            {[1, 2, 3, 4].map((_, i) => (
              <React.Fragment key={i}>
                <span className="text-white font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF2638] shadow-[0_0_8px_#FF2638]" />
                  {language === 'en' ? 'MOHAMED ABU AL-SAUD IZZAT ABU AL-SAUD AL-KHOULI' : 'محمد أبو السعود عزت أبو السعود الخولي'}
                </span>
                <span className="text-[#FF2638]">·</span>
                <span className="text-[#FF2638] font-bold">{language === 'en' ? 'OFFICIAL HANDLE: @A_Y_TR' : 'المعرف الرسمي: A_Y_TR@'}</span>
                <span className="text-[#FF2638]">·</span>
                <span>{language === 'en' ? 'GLOBAL SM TEAM LEADER (EH → DF → SM)' : 'قائد تيم SM العالمي (EH ← DF ← SM)'}</span>
                <span className="text-[#FF2638]">·</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
