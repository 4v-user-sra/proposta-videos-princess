import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, SlidersHorizontal } from 'lucide-react';
import {
  CrownOrnament,
  DeliverableLineIcon,
  GoldDivider,
  PrincessHouseLogo,
  ScrollProgressCrown,
  WhatsAppIcon,
} from './components/BrandMarks';
import { ProposalCustomizerDrawer } from './components/ProposalCustomizerDrawer';
import { ScriptHeading } from './components/ScriptHeading';
import { SparklesCanvas } from './components/SparklesCanvas';
import {
  ProposalConfig,
  buildWhatsAppLink,
  loadProposalConfig,
  saveProposalConfig,
} from './types/proposal';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE = '/src/assets/images/hero_princess_venue_1797262155296.jpg';
const CAPTURE_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-08-31_at_08.23.57__1__715ce263.jpeg';
const DETAILS_IMAGE = '/src/assets/images/detalhes_festa_luxo_1797262158876.jpg';
const CTA_IMAGE = '/src/assets/images/cta_festa_bokeh_1797262159951.jpg';

interface DeliverableItem {
  number: string;
  tag: string;
  icon: 'invite' | 'reels' | 'raw' | 'institutional';
  title: string;
  body: string;
}

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const priceNumberRef = useRef<HTMLSpanElement | null>(null);
  const crownStrokeRef = useRef<SVGPathElement | null>(null);

  const [config, setConfig] = useState<ProposalConfig>(() => loadProposalConfig());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyMobile, setShowStickyMobile] = useState(false);
  const [displayPrice, setDisplayPrice] = useState(config.investmentValue);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const whatsappHref = useMemo(() => buildWhatsAppLink(config), [config]);

  const handleConfigChange = (next: ProposalConfig) => {
    setConfig(next);
    setDisplayPrice(next.investmentValue);
    saveProposalConfig(next);
  };

  const contextWords = useMemo(() => {
    const text = `Vamos captar ${config.eventLabel} na Princess House com um olhar de marca: cada cena pensada para o storytelling que já construímos juntos nas campanhas.`;
    return text.split(' ');
  }, [config.eventLabel]);

  const deliverables: DeliverableItem[] = useMemo(
    () => [
      {
        number: '01',
        tag: 'PRÉ-EVENTO',
        icon: 'invite',
        title: 'Convite Interativo em Motion',
        body: 'Nada de cartão sem graça: o convite da festa vira um vídeo animado (motion design) na identidade da Princess House — feito para ser enviado no WhatsApp e encantar os convidados antes mesmo do evento.',
      },
      {
        number: '02',
        tag: 'PÓS-EVENTO',
        icon: 'reels',
        title: '4 Vídeos Orgânicos Editados',
        body: 'Quatro vídeos verticais para Reels e TikTok editados a partir do material captado no dia, com ritmo, trilha e corte prontos para postar e para escalar como criativo de anúncio.',
      },
      {
        number: '03',
        tag: 'ACESSO TOTAL',
        icon: 'raw',
        title: 'Todo o Material Bruto',
        body: 'Acesso completo a toda a produção captada, sem cortes — um acervo próprio da Princess House para nutrir campanhas, site e redes sociais ao longo de todo o ano.',
      },
      {
        number: '04',
        tag: 'SITE & VENDAS',
        icon: 'institutional',
        title:
          config.institutionalMode === 'two_videos'
            ? '2 Vídeos Institucionais'
            : 'Vídeo Institucional Completo',
        body:
          config.institutionalMode === 'two_videos'
            ? 'Duas peças estratégicas para o site e atendimento comercial: um tour envolvente pelo espaço e a apresentação feita pela própria equipe — quem está por trás de cada festa.'
            : 'Peça institucional para o site: tour pelo espaço e apresentação feita pela própria equipe — vendedores e responsáveis — mostrando quem está por trás de cada festa.',
      },
    ],
    [config.institutionalMode]
  );

  // Sync GSAP + Lenis + ScrollTrigger animations
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayPrice(config.investmentValue);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Global scroll progress & mobile CTA visibility
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      ScrollTrigger.create({
        trigger: '#contexto',
        start: 'top 65%',
        endTrigger: '#cta-footer',
        end: 'top 80%',
        onEnter: () => setShowStickyMobile(true),
        onLeave: () => setShowStickyMobile(false),
        onEnterBack: () => setShowStickyMobile(true),
        onLeaveBack: () => setShowStickyMobile(false),
      });

      // 01 Hero Entrance & Ken Burns
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-logo-anim', { opacity: 0, y: -14, duration: 0.75 })
        .from('.hero-eyebrow-anim', { opacity: 0, y: 16, duration: 0.65 }, '-=0.45')
        .from(
          '.hero-line-1',
          { opacity: 0, y: 24, clipPath: 'inset(0 100% 0 0)', duration: 0.9 },
          '-=0.35'
        )
        .from(
          '.hero-line-2',
          { opacity: 0, y: 24, clipPath: 'inset(0 100% 0 0)', duration: 0.95 },
          '-=0.55'
        )
        .from('.hero-crown-ornament', { opacity: 0, scale: 0.6, duration: 0.5 }, '-=0.4')
        .from('.hero-sub-anim', { opacity: 0, y: 18, duration: 0.7 }, '-=0.45')
        .from('.hero-scroll-anim', { opacity: 0, y: 12, duration: 0.6 }, '-=0.35');

      gsap.fromTo(
        '.hero-bg-photo',
        { scale: 1 },
        {
          scale: 1.08,
          duration: 16,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        }
      );

      // 02 Contexto word-by-word reveal
      gsap.fromTo(
        '.context-word',
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: '#contexto',
            start: 'top 78%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        }
      );

      // 03 Captação Principal mask + stagger
      gsap.from('.capture-photo-mask', {
        clipPath: 'inset(18% 0% 0% 0%)',
        opacity: 0,
        y: 28,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#captacao-principal',
          start: 'top 75%',
          once: true,
        },
      });

      gsap.to('.capture-photo-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#captacao-principal',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.capture-bullet', {
        opacity: 0,
        y: 20,
        filter: 'blur(6px)',
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#captacao-principal',
          start: 'top 72%',
          once: true,
        },
      });

      // 04 Entregáveis cards + journey line
      gsap.fromTo(
        '.journey-line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#entregaveis',
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: 0.5,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.deliverable-card').forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 28,
          rotate: 1.4,
          filter: 'blur(6px)',
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // 05 Diferencial crown stroke draw
      const crownPath = crownStrokeRef.current;
      if (crownPath) {
        const length = crownPath.getTotalLength();
        gsap.set(crownPath, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(crownPath, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#diferencial',
            start: 'top 75%',
            end: 'center 45%',
            scrub: 0.8,
          },
        });
      }

      gsap.from('.diferencial-reveal', {
        opacity: 0,
        y: 24,
        filter: 'blur(6px)',
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#diferencial',
          start: 'top 72%',
          once: true,
        },
      });

      // 06 Investimento count-up
      const counterObj = { val: 0 };
      ScrollTrigger.create({
        trigger: '#investimento',
        start: 'top 76%',
        once: true,
        onEnter: () => {
          gsap.to(counterObj, {
            val: config.investmentValue,
            duration: 1.2,
            ease: 'power3.out',
            onUpdate: () => {
              setDisplayPrice(Math.round(counterObj.val));
            },
          });
        },
      });

      gsap.from('.pricing-icon-tile', {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#investimento',
          start: 'top 68%',
          once: true,
        },
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [config.investmentValue]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full text-white selection:bg-[#E0157A]/40"
      style={{
        background: 'linear-gradient(180deg, #2A0A1A 0%, #4A0E2B 55%, #7A1240 100%)',
      }}
    >
      {/* Subtle floating gold dust particles */}
      <SparklesCanvas />

      {/* Top-right scroll progress crown */}
      <ScrollProgressCrown progress={scrollProgress} />

      {/* =========================================================
          01. HERO — FULLSCREEN ENCHANTED EDITORIAL OPENING
      ========================================================== */}
      <section
        id="hero"
        className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden"
      >
        {/* Background photography with left-to-right wine gradient overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#2A0A1A]">
          {!imgErrors.hero && (
            <img
              src={HERO_IMAGE}
              alt="Salão Princess House iluminado com espelho camarim e balões rose gold"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((prev) => ({ ...prev, hero: true }))}
              className="hero-bg-photo w-full h-full object-cover object-center md:object-right opacity-85"
            />
          )}
          {/* Wine lateral overlay matching Princess House creatives */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(42,10,26,0.96) 0%, rgba(42,10,26,0.78) 44%, rgba(42,10,26,0.28) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(42,10,26,0.68) 0%, transparent 28%, rgba(42,10,26,0.88) 100%)',
            }}
          />
          {/* Ambient magenta glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 72% 32%, rgba(224,21,122,0.32), transparent 58%)',
            }}
          />
        </div>

        {/* Centered Logo at Top */}
        <header className="relative z-20 pt-7 md:pt-9 px-6 flex flex-col items-center">
          <div className="hero-logo-anim">
            <PrincessHouseLogo />
          </div>
          <nav
            aria-label="Seções da proposta"
            className="hidden md:flex items-center gap-8 mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFF6F8]/70"
          >
            <button
              type="button"
              onClick={() => scrollToSection('#captacao-principal')}
              className="hover:text-[#F3D3A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Captação
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#entregaveis')}
              className="hover:text-[#F3D3A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Entregáveis
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#diferencial')}
              className="hover:text-[#F3D3A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Por que a V4
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#investimento')}
              className="hover:text-[#F3D3A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Investimento
            </button>
          </nav>
        </header>

        {/* Hero Main Content */}
        <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6 md:px-16 my-auto py-12">
          <div className="max-w-2xl">
            <p className="hero-eyebrow-anim text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#F3D3A6] mb-5">
              PROPOSTA EXCLUSIVA · V4 COMPANY
            </p>
            <ScriptHeading
              line1="Captação"
              line2Gold="Audiovisual"
              size="hero"
              align="left"
              heroTitleRef
            />
            <p className="hero-sub-anim mt-6 md:mt-8 text-[17px] md:text-[20px] leading-[1.6] text-[#FFF6F8]/85 max-w-lg font-normal">
              Transformar a festa em conteúdo que vende o ano inteiro.
            </p>

            <div className="hero-sub-anim mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#investimento')}
                className="btn-shimmer inline-flex items-center gap-2.5 rounded-full border border-[#D9A36A]/70 bg-[#4A0E2B]/65 hover:bg-[#E0157A] hover:border-[#E0157A] text-white text-xs font-semibold uppercase tracking-[0.16em] px-7 py-3.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ver investimento
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#22c15d] text-[#072613] text-xs font-bold uppercase tracking-[0.14em] px-7 py-3.5 transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Aprovar Proposta
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Hint */}
        <div className="relative z-20 pb-8 flex flex-col items-center gap-2 hero-scroll-anim">
          <button
            type="button"
            onClick={() => scrollToSection('#contexto')}
            className="group flex flex-col items-center gap-2 text-[#F3D3A6]/80 hover:text-[#F3D3A6] transition-colors cursor-pointer"
            aria-label="Rolar para descobrir a proposta"
          >
            <CrownOrnament className="w-5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap">
              ROLE PARA DESCOBRIR
            </span>
            <ArrowDown className="w-3.5 h-3.5 opacity-75 animate-bounce" />
          </button>
        </div>
      </section>

      {/* =========================================================
          02. CONTEXTO — O QUE VAMOS FAZER
      ========================================================== */}
      <section
        id="contexto"
        className="relative z-20 py-24 md:py-36 px-6 md:px-16"
      >
        <div className="max-w-[760px] mx-auto text-center">
          <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#F3D3A6]/90 mb-6">
            O QUE VAMOS FAZER
          </p>
          <p className="text-[22px] sm:text-[26px] md:text-[32px] leading-[1.48] font-normal text-[#FFF6F8]">
            {contextWords.map((word, index) => (
              <span key={`${word}-${index}`} className="context-word inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </p>
        </div>
      </section>

      <GoldDivider />

      {/* =========================================================
          03. CAPTAÇÃO PRINCIPAL — ENTREGA PRINCIPAL
      ========================================================== */}
      <section
        id="captacao-principal"
        className="relative z-20 py-24 md:py-36 px-6 md:px-16"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Text Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <ScriptHeading
              eyebrow="ENTREGA PRINCIPAL"
              line1="Captação"
              line2Gold="da Festa"
              align="left"
            />

            <ul className="mt-10 space-y-6">
              <li className="capture-bullet flex items-start gap-4">
                <span className="mt-1.5 shrink-0">
                  <CrownOrnament className="w-5 h-3.5" />
                </span>
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#FFF6F8]/85">
                  {config.captureHours}
                </p>
              </li>
              <li className="capture-bullet flex items-start gap-4">
                <span className="mt-1.5 shrink-0">
                  <CrownOrnament className="w-5 h-3.5" />
                </span>
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#FFF6F8]/85">
                  {config.captureTeam}
                </p>
              </li>
              <li className="capture-bullet flex items-start gap-4">
                <span className="mt-1.5 shrink-0">
                  <CrownOrnament className="w-5 h-3.5" />
                </span>
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#FFF6F8]/85">
                  Roteiro de cenas definido antes do dia, alinhado exatamente ao posicionamento e às
                  campanhas da Princess House.
                </p>
              </li>
            </ul>
          </div>

          {/* Editorial Photo Column */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="capture-photo-mask relative w-full min-h-[420px] lg:min-h-[540px] rounded-[24px] overflow-hidden border border-[#D9A36A]/45 shadow-[0_24px_64px_rgba(0,0,0,0.48)] bg-[#2A0A1A]">
              {!imgErrors.capture ? (
                <img
                  src={CAPTURE_IMAGE}
                  alt="Convidada comemorando no camarim com balões rose gold na Princess House"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, capture: true }))}
                  className="capture-photo-parallax w-full h-[112%] -mt-[6%] object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#4A0E2B] to-[#2A0A1A] p-8 text-center">
                  <CrownOrnament className="w-12 h-8 opacity-60" />
                </div>
              )}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 52%, rgba(42,10,26,0.88) 100%)',
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3D3A6]">
                  Direção de cena · Identidade Princess House
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* =========================================================
          04. ENTREGÁVEIS ADICIONAIS — TUDO QUE ESTÁ INCLUSO
      ========================================================== */}
      <section
        id="entregaveis"
        className="relative z-20 py-24 md:py-36 px-6 md:px-16"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Header Column (desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <ScriptHeading
              eyebrow="ALÉM DA CAPTAÇÃO"
              line1="Tudo que"
              line2Gold="está incluso"
              align="left"
            />
            <p className="mt-6 text-[16px] md:text-[17px] leading-[1.65] text-[#FFF6F8]/78 max-w-md">
              Não é apenas um dia de gravação. É um pacote completo de ativos digitais que alimenta
              suas redes, seu site e seu funil de vendas antes e depois da festa.
            </p>

            {/* Luxury detail preview */}
            <div className="mt-10 hidden lg:block rounded-[24px] overflow-hidden border border-[#D9A36A]/35 shadow-[0_20px_50px_rgba(0,0,0,0.4)] aspect-[4/3] bg-[#2A0A1A] relative">
              {!imgErrors.details ? (
                <img
                  src={DETAILS_IMAGE}
                  alt="Detalhes de mesa com coroa dourada e laço de veludo rosa"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, details: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#4A0E2B] to-[#2A0A1A]" />
              )}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 50%, rgba(42,10,26,0.84) 100%)',
                }}
              />
              <p className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3D3A6]">
                Cada detalhe vira ativo de marca
              </p>
            </div>
          </div>

          {/* Right Cards Column with Vertical Gold Journey Line */}
          <div className="lg:col-span-7 relative pl-0 md:pl-10">
            {/* Vertical gold hairline drawn on scroll */}
            <div
              className="hidden md:block absolute left-2 top-4 bottom-4 w-px bg-[#D9A36A]/20"
              aria-hidden="true"
            >
              <div className="journey-line-fill w-full h-full origin-top bg-gradient-to-b from-[#F3D3A6] via-[#E0157A] to-[#D9A36A]" />
            </div>

            <div className="space-y-6">
              {deliverables.map((item) => (
                <article
                  key={item.number}
                  className="deliverable-card card-gold-outline relative rounded-[16px] p-7 md:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl border border-[#D9A36A]/45 bg-[#2A0A1A]/75 flex items-center justify-center shrink-0">
                        <DeliverableLineIcon type={item.icon} className="w-8 h-8" />
                      </div>
                      <div>
                        {/* Clean unboxed typographic metadata (Zero-Pill) */}
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3D3A6]/85">
                          <span className="tabular-nums">{item.number}</span>
                          <span aria-hidden="true" className="mx-2 text-[#E0157A]">
                            ·
                          </span>
                          <span>{item.tag}</span>
                        </p>
                        <h3 className="mt-1.5 text-[20px] md:text-[22px] font-semibold text-white leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className="font-display font-bold text-[30px] md:text-[38px] leading-none tracking-[-0.03em] tabular-nums text-gold-gradient select-none shrink-0"
                      aria-hidden="true"
                    >
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] md:text-[16px] leading-[1.68] text-[#FFF6F8]/80">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05. DIFERENCIAL — POR QUE A V4
      ========================================================== */}
      <section
        id="diferencial"
        className="relative z-20 py-28 md:py-40 px-6 md:px-16 overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(122,18,64,0.68) 0%, rgba(42,10,26,0.96) 72%)',
        }}
      >
        {/* Background Giant Vector Crown drawn on scroll */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25"
          aria-hidden="true"
        >
          <svg viewBox="0 0 420 290" fill="none" className="w-[82vw] max-w-[680px] h-auto">
            <defs>
              <linearGradient id="bigCrownStroke" x1="0" y1="0" x2="420" y2="290" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A9733F" />
                <stop offset="50%" stopColor="#F3D3A6" />
                <stop offset="100%" stopColor="#E0157A" />
              </linearGradient>
            </defs>
            <path
              ref={crownStrokeRef}
              d="M52 246L26 88L142 162L210 38L278 162L394 88L368 246H52Z"
              stroke="url(#bigCrownStroke)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-[980px] mx-auto text-center">
          <div className="diferencial-reveal">
            <ScriptHeading
              eyebrow="POR QUE A V4"
              line1="O que ninguém"
              line2Gold="consegue replicar"
              align="center"
            />
          </div>

          <p className="diferencial-reveal mt-8 text-[17px] md:text-[20px] leading-[1.7] text-[#FFF6F8]/88 max-w-3xl mx-auto">
            Nós já temos todo o projeto da Princess House: posicionamento, storytelling, persona,
            campanhas e os criativos que estão rodando hoje. A captação nasce desse contexto — por
            isso cada vídeo já sai pronto para vender.{' '}
            <span className="text-[#F3D3A6] font-medium">
              Um filmmaker de fora filma a festa; nós filmamos a estratégia.
            </span>
          </p>

          {/* Clean editorial comparison separated by hairline borders & whitespace */}
          <div className="diferencial-reveal mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-left border-t border-b border-[#D9A36A]/25 py-10">
            <div className="md:pr-6 md:border-r md:border-[#D9A36A]/20">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#FFF6F8]/55 mb-5">
                Filmmaker avulso
              </p>
              <ul className="space-y-4 text-[15px] md:text-[16px] text-[#FFF6F8]/65">
                <li className="flex items-start gap-3">
                  <span className="text-[#FFF6F8]/40 mt-0.5" aria-hidden="true">
                    —
                  </span>
                  <span>Filma o que vê no dia, sem leitura de marca ou funil</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFF6F8]/40 mt-0.5" aria-hidden="true">
                    —
                  </span>
                  <span>Entrega o vídeo final e encerra o relacionamento</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFF6F8]/40 mt-0.5" aria-hidden="true">
                    —
                  </span>
                  <span>Nenhuma ligação com os anúncios e campanhas ativas</span>
                </li>
              </ul>
            </div>

            <div className="md:pl-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F3D3A6] mb-5">
                V4 × Princess House
              </p>
              <ul className="space-y-4 text-[15px] md:text-[16px] text-[#FFF6F8]/92">
                <li className="flex items-start gap-3">
                  <span className="mt-1 shrink-0">
                    <CrownOrnament className="w-4 h-3" />
                  </span>
                  <span>Roteiro pensado a partir do storytelling que já converte</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 shrink-0">
                    <CrownOrnament className="w-4 h-3" />
                  </span>
                  <span>Material vira anúncio, conteúdo orgânico, convite e página de vendas</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 shrink-0">
                    <CrownOrnament className="w-4 h-3" />
                  </span>
                  <span>Produção conectada diretamente ao funil e aos resultados do negócio</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          06. INVESTIMENTO — PADRÃO CRIATIVOS PRINCESS HOUSE
      ========================================================== */}
      <section
        id="investimento"
        className="relative z-20 py-24 md:py-36 px-6 md:px-16"
      >
        <div className="max-w-[960px] mx-auto">
          <div className="card-gold-outline rounded-[24px] px-6 py-12 sm:px-12 md:py-16 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(224,21,122,0.22), transparent 65%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.26em] text-[#F3D3A6]">
                INVESTIMENTO TOTAL
              </p>

              {/* Price Lockup: R$ in gold, value in crisp Google Sans white */}
              <div className="mt-6 flex items-baseline justify-center gap-2 sm:gap-3 flex-wrap">
                <span className="font-display font-semibold text-[28px] md:text-[38px] text-gold-gradient">
                  R$
                </span>
                <span
                  ref={priceNumberRef}
                  className="font-display font-bold text-[clamp(56px,9vw,108px)] leading-[0.95] text-white tabular-nums tracking-[-0.035em]"
                >
                  {displayPrice.toLocaleString('pt-BR')}
                </span>
                <span className="font-display text-[22px] md:text-[30px] font-semibold text-[#F3D3A6]/90 tabular-nums">
                  ,00
                </span>
              </div>

              <p className="mt-6 text-[15px] md:text-[17px] text-[#FFF6F8]/82 max-w-xl mx-auto">
                {config.paymentTerms}
              </p>

              {/* 4 Gold-outlined benefit icon cards */}
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: 'invite' as const, label: 'Convite em Motion' },
                  { icon: 'reels' as const, label: '4 Vídeos Orgânicos' },
                  { icon: 'raw' as const, label: 'Material Bruto' },
                  {
                    icon: 'institutional' as const,
                    label:
                      config.institutionalMode === 'two_videos'
                        ? '2 Institucionais'
                        : 'Institucional',
                  },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className="pricing-icon-tile rounded-[16px] border border-[#D9A36A]/55 bg-[#2A0A1A]/55 px-4 py-5 flex flex-col items-center justify-center gap-3"
                  >
                    <DeliverableLineIcon type={tile.icon} className="w-8 h-8" />
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white leading-tight text-center">
                      {tile.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-10 text-[12px] font-medium tracking-[0.08em] text-[#FFF6F8]/60">
                {config.deliveryAndValidity}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          07. CTA & FOOTER — VAMOS CRIAR ESSA HISTÓRIA?
      ========================================================== */}
      <footer
        id="cta-footer"
        className="relative z-20 min-h-[82svh] flex flex-col justify-between overflow-hidden"
      >
        {/* Background bokeh party photo */}
        <div className="absolute inset-0 z-0 bg-[#2A0A1A]">
          {!imgErrors.cta && (
            <img
              src={CTA_IMAGE}
              alt="Salão de festas iluminado com luzes douradas e cortinas vinho"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((prev) => ({ ...prev, cta: true }))}
              className="w-full h-full object-cover opacity-55"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(42,10,26,0.96) 0%, rgba(74,14,43,0.72) 50%, rgba(42,10,26,0.97) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 md:px-16 py-24 text-center">
          <ScriptHeading
            eyebrow="PRÓXIMO PASSO"
            line1="Vamos criar"
            line2Gold="essa história?"
            align="center"
          />
          <p className="mt-6 text-[16px] md:text-[18px] text-[#FFF6F8]/82 max-w-lg leading-[1.6]">
            Garanta a agenda de captação e leve a estética e a estratégia da Princess House para um
            novo patamar.
          </p>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-pulse btn-shimmer mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] hover:bg-[#22c15d] text-[#072613] font-bold text-sm uppercase tracking-[0.14em] px-9 py-4 transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Aprovar Proposta
          </a>
        </div>

        {/* Quiet Footer */}
        <div className="relative z-10 border-t border-[#D9A36A]/20 px-6 md:px-16 py-7">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#FFF6F8]/60">
            <p className="text-center sm:text-left">
              Princess House × V4 Company · {config.cityDate}
            </p>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 text-[#F3D3A6]/80 hover:text-[#F3D3A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Personalizar valores e dados
            </button>
          </div>
        </div>
      </footer>

      {/* =========================================================
          MOBILE STICKY BOTTOM CTA BAR (<10% viewport height)
      ========================================================== */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 glass-wine border-t border-[#D9A36A]/35 px-4 py-2.5 flex items-center justify-between gap-3 transition-all duration-300 ${
          showStickyMobile
            ? 'translate-y-0 opacity-100'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => scrollToSection('#investimento')}
          className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3D3A6] px-3 py-2.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Ver investimento
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-[#072613] font-bold text-[11px] uppercase tracking-[0.12em] px-5 py-2.5 whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Aprovar
        </a>
      </div>

      {/* Discreet Commercial Customizer Drawer */}
      <ProposalCustomizerDrawer
        isOpen={drawerOpen}
        config={config}
        onChange={handleConfigChange}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
