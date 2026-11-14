import React, { useState } from 'react';
import { Home, Maximize, Tent, CheckCircle2, ArrowRight, X, ArrowUpRight, Building2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t, isRTL } = useLanguage();
  const [selectedService, setSelectedService] = useState(null);

  const icons = [Home, Tent, Maximize, Building2];
  const images = [
    '/serveice/Villa for Service Page.png',
    '/serveice/Majlis For MBA Service Page.png',
    '/serveice/IMG-20261024-WA0014.jpg.jpeg',
    '/serveice/IMG-20261024-WA0015.jpg.jpeg',
  ];

  const serviceList = t.constructionPage.services.map((item, idx) => ({
    ...item,
    icon: icons[idx] || Home,
    image: images[idx] || '/serveice/Villa for Service Page.png',
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative">
      {/* ========================================================
          HERO SECTION (Light Theme)
      ======================================================== */}
      <section className="relative w-full bg-white overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 flex items-center justify-center text-center">
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        {/* Bottom Fade Gradient for the Grid */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent pointer-events-none z-0"></div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center mt-6 sm:mt-12">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#004080] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#004080] animate-pulse" />
            CONSTRUCTION SERVICES
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#1f2937] tracking-tight mb-5 leading-tight">
            {t.constructionPage.heading}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10">
            {t.constructionPage.intro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
            {/* Call Us Button */}
            <a 
              href="tel:+97450722177"
              className="group flex items-center justify-center gap-3 px-6 py-3.5 sm:py-3 bg-[#f05c26] hover:bg-[#d94a15] text-white rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg active:scale-95 w-full sm:w-auto"
            >
              <span>{t.nav.callUsNow}</span>
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 text-[#f05c26] stroke-[3]" />
              </span>
            </a>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/97450722177"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-6 py-3.5 sm:py-3 bg-[#25D366] hover:bg-[#1ebd5b] text-white rounded-full font-bold text-sm transition-all shadow-md hover:shadow-lg active:scale-95 w-full sm:w-auto"
            >
              <span>{t.nav.chatWhatsApp}</span>
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <svg className="w-4 h-4 text-[#25D366] fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </span>
            </a>
          </div>

        </div>
      </section>

      {/* ========================================================
          SERVICES SECTION - Clean Minimal Cards
      ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#004080] uppercase">
            {isRTL ? 'خدماتنا' : 'WHAT WE OFFER'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0c1b2a] tracking-tight mt-2">
            {isRTL ? 'حلول البناء المتكاملة' : 'Our Construction Solutions'}
          </h2>
          <div className="w-16 h-1 bg-[#004080] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {serviceList.map((s, i) => {
            const Icon = s.icon;
            return (
              <div 
                key={i} 
                onClick={() => setSelectedService(s)}
                className="group cursor-pointer bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 flex flex-col"
              >
                {/* Service Image Thumbnail */}
                <div className="w-full h-64 overflow-hidden relative bg-gray-100">
                  <div className="absolute inset-0 bg-[#0c1b2a]/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 z-20 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Icon className="w-5 h-5 text-[#004080]" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-extrabold text-xl text-[#0c1b2a] group-hover:text-[#004080] transition-colors mb-3">
                    {s.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {s.desc}
                  </p>
                  
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#004080] uppercase tracking-wider mt-auto group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                    <span>{isRTL ? 'عرض التفاصيل' : 'View Details'}</span> <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Construction Service Scope Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 w-full">
        <div className="text-center mb-10">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#004080] uppercase">
            {isRTL ? 'نطاق العمل الكامل' : 'COMPLETE SCOPE'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1b2a] tracking-tight mt-2">
            {isRTL ? 'نطاق خدمات البناء' : 'Construction Service Scope'}
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
            {isRTL 
              ? 'ملخص لكافة إمكانيات وخدمات البناء المقدمة من إم بي إيه للمقاولات في قطر.'
              : 'Summary of all construction capabilities provided by MBA Contracting in Qatar.'}
          </p>
        </div>

        <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200 max-w-5xl mx-auto">
          <table className="w-full text-left rtl:text-right border-collapse">
            <thead>
              <tr className="bg-[#0c1b2a] text-white">
                <th className="py-4 px-6 font-bold text-sm tracking-wide w-1/3 border-r rtl:border-r-0 rtl:border-l border-gray-750">
                  {isRTL ? 'الخدمة' : 'Service'}
                </th>
                <th className="py-4 px-6 font-bold text-sm tracking-wide">
                  {isRTL ? 'الوصف' : 'Description'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {serviceList.map((item, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white hover:bg-gray-50/80 transition-colors' : 'bg-gray-50/50 hover:bg-gray-100/50 transition-colors'}>
                  <td className="py-4 px-6 font-bold text-[#0c1b2a] border-r rtl:border-r-0 rtl:border-l border-gray-200 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#004080] flex-shrink-0" />
                    {item.title}
                  </td>
                  <td className="py-4 px-6 text-gray-700 leading-relaxed">
                    {item.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dynamic Modal Overlay */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0c1b2a]/80 backdrop-blur-sm animate-fade-in">
          <div 
            className="absolute inset-0 cursor-pointer" 
            onClick={() => setSelectedService(null)} 
          />
          
          <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[90vh] animate-slide-up">
            
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-20 w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-gray-800 hover:bg-[#004080] hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image Side */}
            <div className="w-full lg:w-1/2 h-64 lg:h-auto relative bg-[#0c1b2a]">
              <img 
                src={selectedService.image} 
                alt={selectedService.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1b2a] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 rtl:left-auto rtl:right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-300">MBA Contracting</span>
                <h3 className="text-2xl font-bold mt-1">{selectedService.title}</h3>
              </div>
            </div>

            {/* Right Content Side */}
            <div className="w-full lg:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-[#004080] border border-blue-100 uppercase tracking-wider mb-2">
                  {isRTL ? 'خدمة معتمدة في قطر' : 'Verified Qatar Service'}
                </span>
                <h4 className="text-2xl font-extrabold text-[#0c1b2a] mb-3 leading-snug">{selectedService.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {selectedService.desc}
                </p>

                {selectedService.features && (
                  <div className="mb-6 bg-gray-50/80 p-4 rounded-xl border border-gray-100">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3">
                      {isRTL ? 'نطاق العمل وأبرز المميزات:' : 'Key Scope & Deliverables:'}
                    </h5>
                    <ul className="space-y-2">
                      {selectedService.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#004080] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Action Buttons in Modal */}
              <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <a 
                  href="tel:+97450722177"
                  className="flex-1 bg-[#004080] hover:bg-[#002952] text-white py-3 px-4 rounded-xl font-bold text-center text-sm transition-colors flex items-center justify-center gap-2"
                >
                  {t.nav.callUsNow}
                </a>
                <a 
                  href="https://wa.me/97450722177" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 bg-[#2ed573] hover:bg-[#27ae60] text-white py-3 px-4 rounded-xl font-bold text-center text-sm transition-colors flex items-center justify-center gap-2"
                >
                  {t.nav.chatWA}
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
