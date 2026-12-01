import React, { useState } from 'react';
import { Language } from '../types';
import { skillsData } from '../data/portfolioData';
import { Search, Terminal } from 'lucide-react';

interface SkillsDashboardProps {
  language: Language;
}

export const SkillsDashboard: React.FC<SkillsDashboardProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'redteam' | 'blueteam' | 'programming' | 'infrastructure'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cyber Emblems with real circular platform/language icons
  const cyberLogos = [
    {
      name: 'Python',
      nameAr: 'بايثون (Python)',
      tagline: 'Cyber Scripting & Automation',
      taglineAr: 'برمجة نصية وأتمتة أمنية',
      image: '/logo_python_cyber_1794427606692.jpg',
      icon: '/icons/python.svg',
    },
    {
      name: 'Linux',
      nameAr: 'لينكس (Linux)',
      tagline: 'Kernel, CLI & Security Environments',
      taglineAr: 'إدارة النواة وبيئات الفحص',
      image: '/logo_linux_cyber_1794427607786.jpg',
      icon: '/icons/linux.svg',
    },
    {
      name: 'Bash',
      nameAr: 'باش (Bash)',
      tagline: 'Terminal Pipelines & Tooling',
      taglineAr: 'أدوات الطرفية وخطوط الأوامر',
      image: '/logo_bash_terminal_cyber_1794427609416.jpg',
      icon: '/icons/bash.svg',
    },
    {
      name: 'SQL & PHP',
      nameAr: 'قواعد بيانات SQL و PHP',
      tagline: 'Backend Systems & Injection Auditing',
      taglineAr: 'الأنظمة الخلفية وتدقيق الثغرات',
      image: '/logo_sql_php_cyber_1794427609139.jpg',
      icon: '/icons/php.svg',
    },
    {
      name: 'C & C++',
      nameAr: 'لغات C و ++C',
      tagline: 'Low-Level Systems & Memory Architecture',
      taglineAr: 'برمجة النظم وهيكلية الذاكرة',
      image: '/logo_cpp_systems_cyber_1794427609761.jpg',
      icon: '/icons/cpp.svg',
    },
  ];

  // Official circular logo image next to every skill name across all disciplines
  const getSkillOfficialLogo = (skillName: string, category: string): { src: string; label: string } => {
    const key = skillName.toLowerCase();

    if (key === 'python') return { src: '/icons/python.svg', label: 'Python' };
    if (key === 'bash' || key === 'scripting & automation') return { src: '/icons/bash.svg', label: 'Bash' };
    if (key === 'php') return { src: '/icons/php.svg', label: 'PHP' };
    if (key === 'sql' || key === 'sql databases') return { src: '/icons/sql.svg', label: 'SQL' };
    if (key === 'html') return { src: '/icons/html5.svg', label: 'HTML5' };
    if (key === 'css') return { src: '/icons/css3.svg', label: 'CSS3' };
    if (key === 'javascript') return { src: '/icons/javascript.svg', label: 'JavaScript' };
    if (key === 'c') return { src: '/icons/c.svg', label: 'C' };
    if (key === 'c++') return { src: '/icons/cpp.svg', label: 'C++' };

    if (key.includes('windows')) {
      return { src: '/icons/windows.svg', label: 'Windows' };
    }
    if (key.includes('prompt engineering') || key.includes('modern ai') || key.includes('ai-assisted') || key.includes('technical english') || key.includes('endpoint security')) {
      return { src: '/icons/cisco.svg', label: 'Cisco NetAcad' };
    }
    if (key.includes('pre security') || key.includes('tryhackme')) {
      return { src: '/icons/tryhackme.svg', label: 'TryHackMe' };
    }
    if (key.includes('linux') || key.includes('iptables')) {
      return { src: '/icons/linux.svg', label: 'Linux' };
    }
    if (key.includes('azure') || key.includes('cloud')) {
      return { src: '/icons/azure.svg', label: 'Cloud / Azure' };
    }
    if (key.includes('fortinet') || key.includes('firewall') || key.includes('symantec') || key.includes('malware mitigation')) {
      return { src: '/icons/fortinet.svg', label: 'Fortinet' };
    }
    if (key.includes('web') || key.includes('application security')) {
      return { src: '/icons/owasp.svg', label: 'OWASP' };
    }
    if (key.includes('network') || key.includes('ccna')) {
      return { src: '/icons/cisco.svg', label: 'Cisco' };
    }
    if (
      key.includes('threat') ||
      key.includes('recon') ||
      key.includes('intelligence') ||
      key.includes('detection') ||
      key.includes('incident')
    ) {
      return { src: '/icons/wireshark.svg', label: 'Wireshark' };
    }
    if (
      key.includes('penetration') ||
      key.includes('ethical hacking') ||
      key.includes('cybersecurity') ||
      key.includes('vulnerability') ||
      key.includes('security testing') ||
      key.includes('social engineering')
    ) {
      return {
        src: key.includes('ethical') || key.includes('penetration') ? '/icons/kalilinux.svg' : '/icons/tryhackme.svg',
        label: 'Security Lab',
      };
    }

    if (category === 'redteam') return { src: '/icons/kalilinux.svg', label: 'Kali Linux' };
    if (category === 'blueteam') return { src: '/icons/fortinet.svg', label: 'Cyber Defense' };
    if (category === 'programming') return { src: '/icons/github.svg', label: 'Code' };
    return { src: '/icons/linux.svg', label: 'Systems' };
  };

  const t = {
    en: {
      kicker: '04 · TECHNICAL MATRIX & CYBER EMBLEMS',
      title: 'Programming Languages & Systems Matrix',
      subtitle: 'Custom cyber emblems and technical skills across offensive Red Team operations, defensive security, systems, and code.',
      emblemsTitle: 'Cyber Tech Stack & Programming Emblems',
      disclaimer: 'Transparent self-assessment: Practical exploration and hands-on application.',
      categories: [
        { id: 'all', label: 'All Disciplines' },
        { id: 'redteam', label: 'Red Team (Offensive)' },
        { id: 'blueteam', label: 'Blue Team (Defensive)' },
        { id: 'programming', label: 'Programming' },
        { id: 'infrastructure', label: 'Infrastructure & Linux' },
      ],
      searchPlaceholder: 'Search skills (e.g. Python, Linux, Recon)...',
      emptySearch: 'No skills found matching your filter criteria.',
    },
    ar: {
      kicker: '04 · مصفوفة المهارات والشعارات التقنية',
      title: 'لغات البرمجة والأنظمة والمهارات',
      subtitle: 'شعارات سيبرانية مصممة ومصفوفة مهارات مُتقنة في الفريق الأحمر الهجومي والدفاعي وإدارة الأنظمة والبرمجة.',
      emblemsTitle: 'شعارات لغات البرمجة والأنظمة السيبرانية',
      disclaimer: 'مهارات متعلمة ومُمارسة عملياً في بيئات الاختبار.',
      categories: [
        { id: 'all', label: 'جميع المجالات' },
        { id: 'redteam', label: 'الفريق الأحمر (الهجومي)' },
        { id: 'blueteam', label: 'الفريق الأزرق (الدفاعي)' },
        { id: 'programming', label: 'لغات البرمجة' },
        { id: 'infrastructure', label: 'البنية التحتية ولينكس' },
      ],
      searchPlaceholder: 'ابحث في المهارات (مثل: بايثون، لينكس، استطلاع)...',
      emptySearch: 'لم يتم العثور على مهارات مطابقة لبحثك.',
    }
  }[language];

  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const nameMatch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (skill.notes && skill.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (skill.notesAr && skill.notesAr.includes(searchQuery));
    return matchesCategory && nameMatch;
  });

  return (
    <section id="skills" className="py-14 sm:py-16 bg-transparent relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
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

        {/* 1. Cyber Emblems Gallery */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="w-4 h-4 text-blue-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              {t.emblemsTitle}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {cyberLogos.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl cyber-glass-box overflow-hidden flex flex-col items-center text-center p-3"
              >
                {/* Emblem Image Artwork */}
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-black mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                  {/* Real small circular official tech logo badge */}
                  <div className="absolute bottom-2 right-2 rtl:right-auto rtl:left-2 w-9 h-9 rounded-full bg-black border border-zinc-800 p-1.5 shadow-lg flex items-center justify-center overflow-hidden">
                    <img src={item.icon} alt={`${item.name} Icon`} className="w-full h-full object-contain" decoding="async" />
                  </div>
                </div>

                <div className="w-full">
                  <div className="text-sm font-bold text-white group-hover:text-[#FF2638] transition-colors truncate">
                    {language === 'en' ? item.name : item.nameAr}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF] font-mono-data mt-0.5 line-clamp-1">
                    {language === 'en' ? item.tagline : item.taglineAr}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-black rounded-xl border border-zinc-800 overflow-x-auto">
            {t.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                type="button"
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#FF2638] text-white shadow-[0_0_12px_rgba(255,38,56,0.3)]'
                    : 'text-[#9CA3AF] hover:text-white hover:bg-zinc-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-4 rtl:pl-4 rtl:pr-9 py-2 text-xs bg-black border border-zinc-800 rounded-xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#FF2638] transition-colors font-mono-data"
            />
          </div>
        </div>

        {/* 3. Skills Cards Grid with Real Official Circular Icons beside every Skill Name */}
        {filteredSkills.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-black border border-zinc-900">
            <p className="text-sm text-[#9CA3AF]">{t.emptySearch}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredSkills.map((skill, index) => {
              const logo = getSkillOfficialLogo(skill.name, skill.category);
              return (
                <div
                  key={index}
                  className="p-4 rounded-xl cyber-glass-box group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className="w-7 h-7 rounded-full bg-black border border-zinc-800 group-hover:border-blue-400/60 p-1 flex items-center justify-center shrink-0 overflow-hidden transition-colors"
                          title={logo.label}
                        >
                          <img
                            src={logo.src}
                            alt={`${skill.name} Official Logo`}
                            className="w-full h-full object-contain rounded-full"
                            decoding="async"
                          />
                        </div>
                        <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#FF2638] transition-colors truncate">
                          {skill.name}
                        </h3>
                      </div>

                      <span className="text-[10px] font-mono-data px-2 py-0.5 rounded bg-black border border-blue-500/25 text-blue-300 shrink-0">
                        {language === 'en' ? skill.level : skill.levelAr}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-[#9CA3AF] leading-relaxed">
                      {language === 'en' ? skill.notes : skill.notesAr}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-zinc-900 flex items-center justify-between text-[10px] text-[#9CA3AF] font-mono-data">
                    <span className="uppercase text-[10px] tracking-wider text-[#FF2638]">
                      {skill.category}
                    </span>
                    <span className="text-blue-400/80">{language === 'en' ? 'PRACTICED & APPLIED' : 'مُتقنة ومُمارسة'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
