/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { translations } from './i18n';
import heroImage from './images/pq40rX0O6audMZA7Lg3bdIx35A.avif';
import github from './images/github.png';
import gmail from './images/gmail.png';
import image9 from './images/image 9.png';
import image10 from './images/image 10.png';
import imessage from './images/imessage.png';
import messanger from './images/messanger.png';
import notion from './images/notion.png';
import perplexity from './images/perplexity.png';
import thumbnail from './images/thumbnail.jpg';
import platformGraphic from './images/platformGraphic.avif';
import graphics from './images/graphics.png';
import avatar from './images/avatar.png';





function Section({ children, className = "", innerClassName = "", id }: { children: React.ReactNode, className?: string, innerClassName?: string, id?: string }) {
  return (
    <section id={id} className={`w-full border-b border-[#282828] flex justify-center ${className}`}>
      <div className={`w-full max-w-[1336px] border-x border-[#282828] ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}

function Pill({ text, iconSrc }: { text: string, iconSrc?: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#282828] rounded-full text-xs font-mono tracking-wider text-white">
      {iconSrc ? (
        <img src={iconSrc} alt="" className="w-1 h-1" />
      ) : (
        <div className="w-1 h-1 bg-[#BFF549] rounded-full" />
      )}
      {text}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  return (
    <div className={`min-h-screen bg-[#0D0D0D] text-white font-sans selection:bg-[#BFF549] selection:text-black ${lang === 'ar' ? 'font-arabic' : ''}`}>
      {/* Nav Bar */}
      <nav className="w-full border-b border-[#282828] flex justify-center h-[74px] sticky top-0 z-50 bg-[#0D0D0D]">
        <div className="w-full max-w-[1336px] border-x border-[#282828] flex items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter">{t.brand}</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-[#B4B4B4]">
            <a href="#home" className="hover:text-white transition-colors">{t.home}</a>
            <a href="#pricing" className="hover:text-white transition-colors">{t.pricing}</a>
            <a href="#faq" className="hover:text-white transition-colors">{t.faq}</a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button onClick={toggleLang} className="text-sm font-medium hover:text-[#BFF549] transition-colors">{t.language}</button>
            <button className="text-sm font-medium hover:text-[#BFF549] transition-colors">{t.signIn}</button>
            <button className="group text-sm font-medium bg-[#BFF549] text-[#0D0D0D] px-4 py-2 rounded flex items-center gap-2 hover:bg-white transition-colors duration-300">
              {t.signUp}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-300 ${lang === 'ar' ? 'rotate-180 group-hover:rotate-0' : 'group-hover:rotate-180'}`}>
                <path d="M2.5 6H9.5M9.5 6L6 2.5M9.5 6L6 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFF549] rounded transition-transform duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <div className={`relative w-6 h-6 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-180' : ''}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div 
        id="mobile-menu"
        className={`md:hidden fixed inset-0 top-[74px] bg-[#0D0D0D]/95 backdrop-blur-md z-40 border-b border-[#282828] flex flex-col p-6 gap-6 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-[#BFF549] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFF549] rounded px-2 -mx-2">{t.home}</a>
        <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-[#BFF549] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFF549] rounded px-2 -mx-2">{t.pricing}</a>
        <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-[#BFF549] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFF549] rounded px-2 -mx-2">{t.faq}</a>
        <div className="h-px w-full bg-[#282828] my-2" />
        <button onClick={() => { toggleLang(); setIsMobileMenuOpen(false); }} className="text-lg font-medium text-start hover:text-[#BFF549] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFF549] rounded px-2 -mx-2">{t.language}</button>
        <button onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-start hover:text-[#BFF549] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BFF549] rounded px-2 -mx-2">{t.signIn}</button>
        <button onClick={() => setIsMobileMenuOpen(false)} className="group text-lg font-medium bg-[#BFF549] text-[#0D0D0D] px-4 py-3 rounded flex items-center justify-center gap-2 hover:bg-white transition-colors duration-300 mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]">
          {t.signUp}
        </button>
      </div>

      {/* Hero Section */}
      <Section id="home" innerClassName="flex flex-col lg:flex-row min-h-[800px]">
        <div className="flex-1 flex flex-col justify-center p-10 lg:p-16 border-b lg:border-b-0 lg:border-e border-[#282828]">
          <div className="mb-8">
            <Pill text={t.nowLive} />
          </div>
          <h1 className="text-5xl lg:text-[74px] leading-[1.05] tracking-tight mb-6">
            {t.stopTyping}<br />
            <span className="text-[#999999]">{t.startTalking}</span>
          </h1>
          <p className="text-lg text-[#B4B4B4] mb-10 max-w-md leading-relaxed">
            {t.heroDesc}
          </p>
          <button className="group bg-[#BFF549] text-[#0D0D0D] px-6 py-3 rounded font-medium inline-flex items-center gap-2 w-fit hover:bg-white transition-colors duration-300">
            {t.tryFree}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-300 ${lang === 'ar' ? 'rotate-180 group-hover:rotate-0' : 'group-hover:rotate-180'}`}>
              <path d="M3.33334 8H12.6667M12.6667 8L8 3.33334M12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <div className="flex-1 relative bg-[#131313] min-h-[400px] lg:min-h-full">
          <img src={heroImage} alt="Glaido Interface" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </Section>

      {/* Icons Section */}
      <Section innerClassName="flex flex-col md:flex-row items-center h-auto md:h-[80px] overflow-hidden">
        <div className="hidden md:flex w-full md:w-[376px] h-[80px] items-center justify-center md:justify-start px-10 border-b md:border-b-0 md:border-e border-[#282828] shrink-0 bg-[#0D0D0D] z-10">
          <span className="text-xs font-mono tracking-wider text-white text-center md:text-start">{t.worksInApps}</span>
        </div>
        <div className="w-full md:flex-1 flex overflow-hidden h-[80px] relative">
          <div className={`flex absolute h-full w-[1920px] start-0 ${lang === 'ar' ? 'animate-marquee-rtl' : 'animate-marquee'}`}>
            {[
              github,
              gmail,
              image9,
              image10,
              imessage,
              messanger,
              notion,
              perplexity
            ,
              github,
              gmail,
              image9,
              image10,
              imessage,
              messanger,
              notion,
              perplexity
            ].map((src, i) => (
              <div key={i} className="w-[80px] h-[80px] shrink-0 border-e border-[#282828] flex items-center justify-center bg-[#0D0D0D]">
                <img src={src} alt="App Icon" className="w-10 h-10 opacity-40 hover:opacity-100 transition-opacity object-contain" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Video Section */}
      <Section innerClassName="flex flex-col">
        <div className="h-[333px] flex flex-col items-center justify-center border-b border-[#282828] text-center px-4">
          <div className="mb-6">
            <Pill text={t.inAction} />
          </div>
          <h2 className="text-4xl md:text-5xl tracking-tight">
            {t.seeHow}<br />{t.in60Sec}
          </h2>
        </div>
        <div className="h-auto md:h-[806px] p-10 md:p-16 flex items-center justify-center bg-[#0D0D0D]">
          <div className="relative w-full max-w-[1216px] aspect-video rounded-2xl overflow-hidden border border-[#282828] bg-black group cursor-pointer">
            <img src={thumbnail} alt="Video Thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-black/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 4L20 12L6 20V4Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Platform Section */}
      <Section innerClassName="flex flex-col">
        <div className="h-[408px] flex flex-col items-center justify-center border-b border-[#282828] text-center px-4">
          <div className="mb-6">
            <Pill text={t.howItWorks} />
          </div>
          <h2 className="text-4xl md:text-5xl tracking-tight mb-6">
            {t.finishWork} <span className="text-[#999999]">{t.oneFifth}</span>
          </h2>
          <p className="text-lg text-[#B4B4B4] max-w-2xl">
            {t.platformDesc}
          </p>
        </div>
        <div className="h-[502px] flex flex-col items-center justify-center p-10 relative overflow-hidden">
          <img src={platformGraphic} alt="Platform Graphic" className="w-full max-w-[1249px] object-contain z-10" />
          <div className="absolute bottom-10 inset-x-0 w-full text-center z-20">
            <p className="text-xs font-mono tracking-widest text-[#B4B4B4]">
              {t.platformTags}
            </p>
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section innerClassName="grid grid-cols-1 md:grid-cols-3">
        <div className="p-10 md:p-16 border-b md:border-b-0 md:border-e border-[#282828] flex flex-col justify-start">
          <div className="w-10 h-10 rounded bg-[#282828] flex items-center justify-center mb-6 text-[#BFF549]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <path d="M4 10h16M10 4v16" />
            </svg>
          </div>
          <h3 className="text-2xl font-medium mb-4">{t.feat1Title}</h3>
          <p className="text-[#B4B4B4] leading-relaxed">
            {t.feat1Desc}
          </p>
        </div>
        <div className="p-10 md:p-16 border-b md:border-b-0 md:border-e border-[#282828] flex flex-col justify-start">
          <div className="w-10 h-10 rounded bg-[#282828] flex items-center justify-center mb-6 text-[#BFF549]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h3 className="text-2xl font-medium mb-4">{t.feat2Title}</h3>
          <p className="text-[#B4B4B4] leading-relaxed">
            {t.feat2Desc}
          </p>
        </div>
        <div className="p-10 md:p-16 flex flex-col justify-start">
          <div className="w-10 h-10 rounded bg-[#282828] flex items-center justify-center mb-6 text-[#BFF549]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h3 className="text-2xl font-medium mb-4">{t.feat3Title}</h3>
          <p className="text-[#B4B4B4] leading-relaxed">
            {t.feat3Desc}
          </p>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section innerClassName="flex flex-col">
        <div className="h-[428px] flex flex-col items-center justify-center border-b border-[#282828] text-center px-4">
          <div className="mb-6">
            <Pill text={t.theTeam} />
          </div>
          <h2 className="text-4xl md:text-5xl tracking-tight">
            {t.meetPeople}<br /><span className="text-[#999999]">{t.magicToday}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 min-h-[296px]">
          <div className="p-10 md:p-16 border-b md:border-b-0 md:border-e border-[#282828] flex flex-col justify-between">
            <p className="text-lg leading-relaxed mb-8">
              {t.test1Quote}
            </p>
            <div className="flex items-center gap-4">
              <img src={avatar} alt="Jack Roberts" className="w-11 h-11 rounded-full object-cover" />
              <div>
                <div className="text-[#BFF549] font-medium">Jack Roberts</div>
                <div className="text-xs font-mono text-[#B4B4B4]">{t.test1Role}</div>
              </div>
            </div>
          </div>
          <div className="p-10 md:p-16 border-b md:border-b-0 md:border-e border-[#282828] flex flex-col justify-between">
            <p className="text-lg leading-relaxed mb-8">
              {t.test2Quote}
            </p>
            <div className="flex items-center gap-4">
              <img src={avatar} alt="Jannis Moore" className="w-11 h-11 rounded-full object-cover" />
              <div>
                <div className="text-[#BFF549] font-medium">Jannis Moore</div>
                <div className="text-xs font-mono text-[#B4B4B4]">{t.test2Role}</div>
              </div>
            </div>
          </div>
          <div className="p-10 md:p-16 flex flex-col justify-between">
            <p className="text-lg leading-relaxed mb-8">
              {t.test3Quote}
            </p>
            <div className="flex items-center gap-4">
              <img src={avatar} alt="Dave Ebbelaar" className="w-11 h-11 rounded-full object-cover" />
              <div>
                <div className="text-[#BFF549] font-medium">Dave Ebbelaar</div>
                <div className="text-xs font-mono text-[#B4B4B4]">{t.test3Role}</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section id="pricing" innerClassName="flex flex-col">
        <div className="h-[428px] flex flex-col items-center justify-center border-b border-[#282828] text-center px-4">
          <div className="mb-6">
            <Pill text={t.nowLive} />
          </div>
          <h2 className="text-4xl md:text-5xl tracking-tight">
            {t.startWriting} <span className="text-[#999999]">{t.fasterToday}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[672px]">
          {/* Free Tier */}
          <div className="p-10 md:p-16 border-b md:border-b-0 md:border-e border-[#282828] flex flex-col">
            <div className="mb-8">
              <span className="text-xs font-mono tracking-wider text-[#B4B4B4]">{t.free}</span>
            </div>
            <div className="mb-12">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-medium">{t.freePrice}</span>
                <span className="text-[#B4B4B4]">{t.perMonth}</span>
              </div>
              <p className="text-[#B4B4B4]">{t.freeForever}</p>
            </div>
            <button className="group w-full bg-[#282828] text-white py-3 rounded font-medium flex items-center justify-center gap-2 hover:bg-white hover:text-[#0D0D0D] transition-colors duration-300 mb-12">
              {t.getStarted}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-300 ${lang === 'ar' ? 'rotate-180 group-hover:rotate-0' : 'group-hover:rotate-180'}`}>
                <path d="M3.33334 8H12.6667M12.6667 8L8 3.33334M12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="flex flex-col gap-4">
              <p className="font-medium mb-2">{t.noCreditCard}</p>
              <div className="h-px w-full bg-[#282828] mb-2" />
              <FeatureItem text={t.freeFeat1} />
              <FeatureItem text={t.freeFeat2} />
              <FeatureItem text={t.freeFeat3} />
            </div>
          </div>
          
          {/* Pro Tier */}
          <div className="p-10 md:p-16 bg-[#212121] flex flex-col relative overflow-hidden">
            <div className="absolute top-8 end-8">
              <img src={graphics} alt="Glaido Detail" className="h-6 object-contain opacity-50" />
            </div>
            <div className="mb-8">
              <span className="text-xs font-mono tracking-wider text-[#BFF549]">{t.pro}</span>
            </div>
            <div className="mb-12">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-medium">{t.proPrice}</span>
                <span className="text-[#B4B4B4]">{t.perMonth}</span>
              </div>
              <p className="text-[#B4B4B4]">{t.billedMonthly}</p>
            </div>
            <button className="group w-full bg-[#BFF549] text-[#0D0D0D] py-3 rounded font-medium flex items-center justify-center gap-2 hover:bg-white transition-colors duration-300 mb-12">
              {t.getStarted}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-300 ${lang === 'ar' ? 'rotate-180 group-hover:rotate-0' : 'group-hover:rotate-180'}`}>
                <path d="M3.33334 8H12.6667M12.6667 8L8 3.33334M12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="flex flex-col gap-4">
              <p className="font-medium mb-2">{t.noCreditCard}</p>
              <div className="h-px w-full bg-[#333] mb-2" />
              <FeatureItem text={t.proFeat1} />
              <FeatureItem text={t.proFeat2} />
              <FeatureItem text={t.proFeat3} />
              <FeatureItem text={t.proFeat4} />
              <FeatureItem text={t.proFeat5} />
              <FeatureItem text={t.proFeat6} />
              <FeatureItem text={t.proFeat7} />
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq" innerClassName="flex flex-col">
        <div className="h-[371px] flex flex-col items-center justify-center border-b border-[#282828] text-center px-4">
          <div className="mb-6">
            <Pill text={t.faq} />
          </div>
          <h2 className="text-4xl md:text-5xl tracking-tight">
            {t.faqTitle}
          </h2>
        </div>
        <div className="flex flex-col">
          <FaqItem 
            question={t.faq1Q} 
            answer={t.faq1A}
          />
          <FaqItem 
            question={t.faq2Q} 
            answer={t.faq2A}
          />
          <FaqItem 
            question={t.faq3Q} 
            answer={t.faq3A}
          />
          <FaqItem 
            question={t.faq4Q} 
            answer={t.faq4A}
          />
          <FaqItem 
            question={t.faq5Q} 
            answer={t.faq5A}
          />
          <FaqItem 
            question={t.faq6Q} 
            answer={t.faq6A}
          />
          <FaqItem 
            question={t.faq7Q} 
            answer={t.faq7A}
            isLast 
          />
        </div>
      </Section>

      {/* CTA Section */}
      <Section innerClassName="flex flex-col">
        <div className="h-[525px] flex flex-col items-center justify-center border-b border-[#282828] text-center px-4 bg-[#BFF549] relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 543 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150">
              <path d="M433.206 116.62L481.868 216.293M388.452 116.62L437.115 216.293M167.088 113.783L215.751 213.455M211.842 113.783L260.505 213.455M293.221 113.781L373.494 196.743M275.46 133.634L355.732 216.596M266.85 219.293L315.513 318.966M222.096 219.293L270.76 318.966M0.731806 216.456L49.3947 316.129M45.4855 216.456L94.1484 316.129M126.867 216.454L207.139 299.416M109.106 236.308L189.378 319.27M493.605 113.783L542.268 213.455M327.36 0.732101L376.023 100.405M372.114 0.732101L420.776 100.405M453.493 0.730594L533.765 83.6924M435.733 20.5835L516.006 103.546M327.247 216.456L375.911 316.129M372.001 216.456L420.664 316.129M453.381 216.454L533.653 299.416M435.621 236.308L515.893 319.27" stroke="#020202" strokeWidth="2"/>
            </svg>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#131313] rounded-full text-xs font-mono tracking-wider text-[#131313]">
                {t.joinUs}
              </div>
            </div>
            <h2 className="text-4xl md:text-[52px] tracking-tight mb-6 text-[#131313] font-medium">
              {t.getStartedToday}
            </h2>
            <button className="group bg-[#131313] text-white px-6 py-3 rounded font-medium inline-flex items-center gap-2 hover:bg-white hover:text-[#131313] transition-colors duration-300">
              {t.tryFree}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform duration-300 ${lang === 'ar' ? 'rotate-180 group-hover:rotate-0' : 'group-hover:rotate-180'}`}>
                <path d="M3.33334 8H12.6667M12.6667 8L8 3.33334M12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </Section>

      {/* Footer Section */}
      <Section innerClassName="flex flex-col border-b-0">
        <div className="h-auto md:h-[155px] flex flex-col md:flex-row items-center justify-between p-10 gap-8 md:gap-0">
          <div className="flex flex-col gap-4 text-center md:text-start">
            <span className="text-xl font-bold tracking-tighter">{t.brand}</span>
            <p className="text-sm text-[#B4B4B4]">{t.copyright}</p>
          </div>
          <div className="flex gap-16 text-center md:text-start">
            <div className="flex flex-col gap-3">
              <span className="font-medium">{t.about}</span>
              <a href="#pricing" className="text-sm text-[#BFF549] hover:underline">{t.pricing}</a>
              <a href="#faq" className="text-sm text-[#BFF549] hover:underline">{t.faq}</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-medium">{t.legal}</span>
              <a href="#" className="text-sm text-[#BFF549] hover:underline">{t.terms}</a>
              <a href="#" className="text-sm text-[#BFF549] hover:underline">{t.privacy}</a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 w-4 h-4 rounded bg-[#333] flex items-center justify-center shrink-0">
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 3L4.5 8.5L2 6" stroke="#BFF549" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="text-[#EAEAEA]">{text}</span>
    </div>
  );
}

function FaqItem({ question, answer, isLast = false }: { question: string, answer: string, isLast?: boolean }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className={`w-full max-w-[796px] mx-auto border-[#282828] ${!isLast ? 'border-b' : ''}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-start group"
      >
        <span className="text-xl font-normal group-hover:text-[#BFF549] transition-colors pe-8">{question}</span>
        <div className="relative w-4 h-4 shrink-0">
          <div className="absolute top-1/2 start-0 w-full h-[2px] -translate-y-1/2 bg-[#BFF549] rounded-full" />
          <div className={`absolute top-0 start-1/2 w-[2px] h-full -translate-x-1/2 bg-[#BFF549] rounded-full transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} />
        </div>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-[#B4B4B4] leading-relaxed pe-12">
          {answer}
        </p>
      </div>
    </div>
  );
}
