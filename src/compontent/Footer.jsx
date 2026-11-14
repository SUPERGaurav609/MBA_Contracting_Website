import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.services, path: '/services' },
    { name: t.nav.projects, path: '/projects' },
    { name: t.nav.finishingWorks, path: '/finishing-works' },
    { name: t.nav.contact, path: '/contact' },
  ];

  return (
    <footer className="bg-[#f4f9fc] text-[#0c1b2a] pt-16 pb-12 sm:pb-16 border-t border-blue-50 relative overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#0040800d_1px,transparent_1px),linear-gradient(to_bottom,#0040800d_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid with Dashed Dividers on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-0 lg:divide-x rtl:lg:divide-x-reverse lg:divide-dashed lg:divide-gray-200 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col items-center md:items-start text-center md:text-left rtl:md:text-right lg:pr-6 xl:pr-8 rtl:lg:pr-0 rtl:lg:pl-6 rtl:xl:pl-8">
            <Link to="/" className="flex items-center justify-center md:justify-start rtl:md:justify-start mb-6 group focus:outline-none">
              <img 
                src="/logo.png" 
                alt="MBA Contracting Logo" 
                className="h-16 w-auto" 
              />
            </Link>

            <p className="text-gray-700 font-medium text-[12px] sm:text-[13px] leading-relaxed mb-6 max-w-[250px]">
              {t.footer.desc}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 xl:col-span-2 text-center md:text-left rtl:md:text-right lg:px-4 xl:px-6">
            <h3 className="text-[13px] font-bold mb-5 text-[#0c1b2a]">{t.footer.quickLinks}</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-700 font-medium hover:text-[#004080] text-[13px] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3 xl:col-span-3 text-center md:text-left rtl:md:text-right lg:px-4 xl:px-6">
            <h3 className="text-[13px] font-bold mb-5 text-[#0c1b2a]">{t.footer.ourServices}</h3>
            <ul className="space-y-4">
              {t.servicesList.map((service, idx) => (
                <li key={idx}>
                  <Link to="/services" className="text-gray-700 font-medium hover:text-[#004080] text-[13px] transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Action Buttons */}
          <div className="lg:col-span-3 xl:col-span-4 flex flex-col items-center md:items-start lg:items-end rtl:lg:items-start lg:pl-6 xl:pl-8 rtl:lg:pl-0 rtl:lg:pr-6 rtl:xl:pr-8">
            
            <div className="flex flex-col gap-3 w-full max-w-[270px]">
              {/* Call Us Button */}
              <a 
                href="tel:+97450722177" 
                className="inline-flex items-center justify-between gap-3 px-5 py-3 bg-[#004080] hover:bg-[#002952] text-white rounded-full font-bold text-[13px] transition-all shadow-sm w-full"
              >
                <span>{t.nav.callUsNow}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#004080] stroke-[3]" />
                </span>
              </a>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/97450722177" 
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 px-5 py-3 bg-[#25D366] hover:bg-[#1ebd5b] text-white rounded-full font-bold text-[13px] transition-all shadow-sm w-full"
              >
                <span>{t.nav.chatWhatsApp}</span>
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#25D366] fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </span>
              </a>
            </div>

            {/* Location Address */}
            <a 
              href="https://maps.google.com/maps?q=Alkhayarin%20holding%20building%20Doha%20Qatar" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-8 lg:mt-10 flex items-start justify-center lg:justify-end rtl:lg:justify-start gap-2 text-center lg:text-right rtl:lg:text-left w-full group cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#004080] group-hover:text-[#002952] transition-colors shrink-0 mt-0.5" />
              <p className="text-gray-600 group-hover:text-[#004080] transition-colors font-medium text-[12px] sm:text-[13px] leading-relaxed max-w-[200px]">
                {t.contact.address}
              </p>
            </a>

            {/* Social Icons */}
            <div className="mt-6 flex items-center justify-center lg:justify-end rtl:lg:justify-start gap-3 w-full">
              <a href="https://www.instagram.com/mbacontractingqa" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:border-[#E1306C] hover:bg-[#E1306C] bg-white transition-colors shadow-sm" aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 pb-2 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <p className="text-gray-500 font-semibold text-[11px] sm:text-xs text-center md:text-left rtl:md:text-right">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p className="text-gray-500 font-medium text-[11px] sm:text-xs text-center">
            {isRTL ? 'تصميم وتطوير بواسطة ' : 'Design and Developed by '}
            <a 
              href="https://www.worknestconnect.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-bold text-[#0c1b2a] hover:text-[#004080] hover:underline transition-colors cursor-pointer"
            >
              Worknest connect
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy-policy" className="text-gray-500 font-semibold hover:text-[#004080] text-[11px] sm:text-xs transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <Link to="/terms-conditions" className="text-gray-500 font-semibold hover:text-[#004080] text-[11px] sm:text-xs transition-colors">
              {t.footer.termsConditions}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
