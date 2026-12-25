import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from '../data/catalog';

interface HeroCarouselProps {
  onExploreAudio: () => void;
  onExploreCases: () => void;
}

const SLIDES = [
  {
    id: 'audio',
    image: HERO_IMAGES.earbuds,
    alt: 'Femme portant des écouteurs sans fil QCY champagne et tenant le boîtier blanc et doré',
    kicker: 'Audio Signature',
    title: 'Le son pur, sans effort',
    cta: 'Découvrir Audio',
  },
  {
    id: 'cases',
    image: HERO_IMAGES.caseFeatured,
    alt: 'Collection 2026 Coques iPhone 18 Series avec anneau MagSafe bordeaux',
    kicker: 'Collection 2026',
    title: 'Coques iPhone 18 Series',
    cta: 'Voir la collection',
  },
];

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onExploreAudio,
  onExploreCases,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[activeIndex];

  return (
    <section
      aria-label="Mise en avant"
      className="relative w-full -mt-[72px] sm:-mt-[80px] overflow-hidden bg-[#D8D3CA]"
    >
      <div className="relative h-[480px] sm:h-[590px] lg:h-[680px] w-full max-w-[1600px] mx-auto">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {idx === 0 ? (
                <>
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_6%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#F0EEF2] via-[#E5E2E8] to-[#D8D2DC] flex items-center justify-center px-6 pt-20 pb-10">
                  <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">
                    <div className="order-2 md:order-1 text-left">
                      <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF6B00] mb-2">
                        {slide.kicker}
                      </p>
                      <h2 className="text-[32px] sm:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0A1D37] text-balance">
                        {slide.title}
                      </h2>
                      <p className="mt-3 text-[15px] text-[#475467] max-w-md leading-relaxed">
                        Protection cuir grainé bordeaux avec anneau MagSafe rotatif intégré. Disponible pour 18 Pro Max, 18 Pro et Duo.
                      </p>
                      <button
                        type="button"
                        onClick={onExploreCases}
                        className="mt-6 inline-flex items-center gap-2.5 bg-[#0A1D37] hover:bg-[#132C52] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        {slide.cta}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="order-1 md:order-2 flex justify-center">
                      <div className="w-[210px] h-[210px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] rounded-[32px] bg-[#F5F5F7] shadow-[0_24px_60px_rgba(10,29,55,0.12)] overflow-hidden p-4 sm:p-6 flex items-center justify-center">
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {idx === 0 && (
                <div className="absolute inset-x-0 bottom-0 z-20 max-w-6xl mx-auto px-5 sm:px-8 pb-7 sm:pb-10 flex items-end justify-between gap-4">
                  <div className="hidden sm:block max-w-md text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 mb-1.5">
                      {current.kicker}
                    </p>
                    <h1 className="text-[36px] lg:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.06] text-balance drop-shadow-sm">
                      {current.title}
                    </h1>
                    <button
                      type="button"
                      onClick={onExploreAudio}
                      className="mt-4 inline-flex items-center gap-2 bg-white text-[#0A1D37] hover:bg-[#F5F5F7] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      {current.cta}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Mobile minimal hero CTA kept unobtrusive */}
                  <button
                    type="button"
                    onClick={onExploreAudio}
                    className="sm:hidden inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm text-[#0A1D37] text-xs font-bold px-4 py-2 rounded-full shadow-sm whitespace-nowrap shrink-0"
                  >
                    Découvrir
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Slider indicators matching screenshot 2 */}
                  <div
                    role="tablist"
                    aria-label="Diapositives"
                    className="flex items-center gap-2 ml-auto pb-1"
                  >
                    {SLIDES.map((dotSlide, dotIdx) => {
                      const active = dotIdx === activeIndex;
                      return (
                        <button
                          key={dotSlide.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Diapositive ${dotIdx + 1} : ${dotSlide.title}`}
                          onClick={() => setActiveIndex(dotIdx)}
                          className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                            active
                              ? 'w-7 bg-white shadow-sm'
                              : 'w-2 bg-white/55 hover:bg-white/80'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Persistent dots visible when slide 2 is active */}
        {activeIndex === 1 && (
          <div className="absolute inset-x-0 bottom-0 z-20 max-w-6xl mx-auto px-5 sm:px-8 pb-7 sm:pb-10 flex justify-end pointer-events-none">
            <div
              role="tablist"
              aria-label="Diapositives"
              className="pointer-events-auto flex items-center gap-2 pb-1"
            >
              {SLIDES.map((dotSlide, dotIdx) => {
                const active = dotIdx === activeIndex;
                return (
                  <button
                    key={dotSlide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Diapositive ${dotIdx + 1} : ${dotSlide.title}`}
                    onClick={() => setActiveIndex(dotIdx)}
                    className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1D37] ${
                      active
                        ? 'w-7 bg-[#0A1D37]'
                        : 'w-2 bg-[#0A1D37]/30 hover:bg-[#0A1D37]/55'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
