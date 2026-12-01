import React from 'react';
import { SMLogo } from './SMLogo';
import { Language } from '../types';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = {
    en: {
      name: 'MOHAMED ABU AL-SAUD IZZAT ABU AL-SAUD AL-KHOULI',
      title: 'Cybersecurity Student | Aspiring Penetration Tester (Cyber security SM)',
      tagline: 'Learning Today. Securing Tomorrow.',
      copyright: '© 2026 SM — Mohamed Abu Al-saud Izzat Abu Al-Saud Al-Khouli. All Rights Reserved.',
      privacyNote: 'Security-first portfolio: No tracking cookies or personal data harvesting.',
      backToTop: 'Back to Top',
    },
    ar: {
      name: 'محمد أبو السعود عزت أبو السعود الخولي',
      title: 'طالب أمن سيبراني | مختبر اختراق طموح (Cyber security SM)',
      tagline: 'نتعلم اليوم. نحمي الغد.',
      copyright: '© 2026 SM — محمد أبو السعود عزت أبو السعود الخولي. جميع الحقوق محفوظة.',
      privacyNote: 'موقع يراعي الخصوصية والأمان: خالي تماماً من ملفات التتبع أو جمع البيانات الشخصية.',
      backToTop: 'العودة للأعلى',
    }
  }[language];

  return (
    <footer className="bg-black/90 border-t border-zinc-900 py-10 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-900">
          
          {/* Identity & Logo */}
          <div className="flex items-center gap-3.5">
            <SMLogo size="lg" />
            <div>
              <div className="text-sm sm:text-base font-bold text-white tracking-tight">
                {language === 'en' ? (
                  <>
                    MOHAMED <span className="text-[#FF2638]">ABU AL-SAUD IZZAT ABU AL-SAUD AL-KHOULI</span>
                  </>
                ) : (
                  <>
                    محمد <span className="text-[#FF2638]">أبو السعود عزت أبو السعود الخولي</span>
                  </>
                )}
              </div>
              <div className="text-[11px] text-blue-400 font-mono-data font-medium mt-0.5">
                {t.title}
              </div>
              <div className="text-[11px] text-[#9CA3AF] mt-1 italic">
                "{t.tagline}"
              </div>
            </div>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/mohamedabual-saud"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.25)] transition-all flex items-center justify-center p-2 overflow-hidden"
              title="GitHub"
              aria-label="GitHub Profile"
            >
              <img src="/icons/github.svg" alt="GitHub" className="w-full h-full object-contain rounded-full" />
            </a>

            {/* TryHackMe */}
            <a
              href="https://tryhackme.com/p/Mohamed.Abu.AlSaud?utm_campaign=social_share&utm_medium=social&utm_content=profile&utm_source=copy&cardVersion=ac1eb3e5113b&share_date=2026-11-15&sharerId=66d6345933235c9be06c4746"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#FF2638] hover:shadow-[0_0_15px_rgba(255,38,56,0.3)] transition-all flex items-center justify-center p-2 overflow-hidden"
              title="TryHackMe: Mohamed.Abu.AlSaud"
              aria-label="TryHackMe Profile"
            >
              <img src="/icons/tryhackme.svg" alt="TryHackMe" className="w-full h-full object-contain rounded-full" />
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/A_Y_TR"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#229ED9] hover:shadow-[0_0_15px_rgba(34,158,217,0.3)] transition-all flex items-center justify-center p-2 overflow-hidden"
              title="Telegram"
              aria-label="Telegram Channel"
            >
              <img src="/icons/telegram.svg" alt="Telegram" className="w-full h-full object-contain rounded-full" />
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@a_y_tr"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#FF2638] hover:shadow-[0_0_15px_rgba(255,38,56,0.3)] transition-all flex items-center justify-center p-2 overflow-hidden"
              title="TikTok"
              aria-label="TikTok Profile"
            >
              <img src="/icons/tiktok.svg" alt="TikTok" className="w-full h-full object-contain rounded-full" />
            </a>

            {/* Scroll Top Button */}
            <button
              onClick={scrollToTop}
              type="button"
              className="w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 text-[#9CA3AF] hover:text-[#FF2638] hover:border-[#FF2638] hover:shadow-[0_0_15px_rgba(255,38,56,0.3)] transition-all flex items-center justify-center cursor-pointer ml-2 rtl:ml-0 rtl:mr-2"
              title={t.backToTop}
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9CA3AF] font-mono-data gap-4">
          <div>
            {t.copyright}
          </div>
          <div>
            {t.privacyNote}
          </div>
        </div>

      </div>
    </footer>
  );
};
