"use client";

/* eslint-disable @next/next/no-img-element -- local responsive WebP variants are hand-authored for Cloudflare portability */

import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  Clock3,
  Flame,
  Leaf,
  MapPin,
  Menu,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

type Language = "en" | "sq";
type Category = "all" | "burgers" | "chicken" | "sides" | "veggie";

const copy = {
  en: {
    nav: { menu: "Menu", story: "Our way", deals: "Deals", visit: "Visit" },
    concept: "Portfolio concept · demo details",
    skip: "Skip to content",
    filterLabel: "Filter menu items",
    heatLabel: "Choose your heat level",
    allergen: "Ask the team about allergens and ingredient substitutions before ordering.",
    order: "See the menu",
    open: "Open daily · 11:00—23:30",
    heroKicker: "Prishtinë street food · no quiet bites",
    heroTitleTop: "MEDO",
    heroTitleBottom: "FOOD",
    heroCopy:
      "Smashed hard. Sauced loud. Built fresh when hunger stops being polite.",
    heroCta: "Find your favourite",
    heroPrice: "from €6.40",
    heroNote: "The Dirty Double",
    scroll: "Scroll hungry",
    menuEyebrow: "Pick your problem",
    menuTitle: "THE LOUD MENU",
    menuIntro:
      "Four ways to make a clean shirt a bad idea. Filters work. Appetite is your problem.",
    categories: {
      all: "Everything",
      burgers: "Burgers",
      chicken: "Chicken",
      sides: "Sides",
      veggie: "Veggie",
    },
    spicy: "Hot",
    veggie: "Veggie",
    signatureEyebrow: "The one they come back for",
    signatureTitle: "DIRTY BY DESIGN.",
    signatureCopy:
      "Two lace-edged patties, molten cheddar, sharp pickles and MEDO sauce. Nothing accidental. Nothing subtle.",
    signatureCta: "Meet the full menu",
    signatureFacts: ["2 smashed patties", "1 serious sauce", "0 quiet flavours"],
    heatEyebrow: "Set your heat",
    heatTitle: "HOW BRAVE ARE YOU?",
    heatCopy:
      "Choose the mood before the sauce chooses it for you. Every level keeps the flavour; only the consequences change.",
    dealsEyebrow: "Good decisions, bundled",
    dealsTitle: "COMBOS THAT MAKE SENSE",
    dealsCopy: "Real food. Clear prices. No tiny-print gymnastics.",
    chooseDeal: "See what’s inside",
    visitEyebrow: "Come hungry",
    visitTitle: "FIND MEDO IN PRISHTINË.",
    visitCopy:
      "Rr. B, Prishtinë 10000. Dine in, take away, or stand outside pretending you’ll wait before the first bite.",
    directions: "Get directions",
    hours: "Kitchen hours",
    daily: "Monday—Sunday",
    finalEyebrow: "Still scrolling?",
    finalTitle: "THAT’S HUNGER.",
    finalCta: "Fix it with the menu",
    footerLine: "Fast food with nothing to hide.",
    language: "Language",
    closeMenu: "Close navigation",
    openMenu: "Open navigation",
  },
  sq: {
    nav: { menu: "Menuja", story: "Mënyra jonë", deals: "Ofertat", visit: "Na gjej" },
    concept: "Koncept portofoli · të dhëna demo",
    skip: "Kalo te përmbajtja",
    filterLabel: "Filtro artikujt e menusë",
    heatLabel: "Zgjidh nivelin e djegësisë",
    allergen: "Pyet ekipin për alergjenët dhe zëvendësimet e përbërësve para porosisë.",
    order: "Shiko menunë",
    open: "Hapur çdo ditë · 11:00—23:30",
    heroKicker: "Street food në Prishtinë · shije pa zë të ulët",
    heroTitleTop: "MEDO",
    heroTitleBottom: "FOOD",
    heroCopy:
      "E shtypur fort. Me shumë salcë. E përgatitur freskët kur uria s’pret më.",
    heroCta: "Gjej të preferuarën",
    heroPrice: "nga €6.40",
    heroNote: "The Dirty Double",
    scroll: "Zbrit i uritur",
    menuEyebrow: "Zgjidh problemin tënd",
    menuTitle: "MENUJA E ZHURMSHME",
    menuIntro:
      "Katër mënyra për ta bërë këmishën e pastër ide të keqe. Filtrat punojnë. Uria është e jotja.",
    categories: {
      all: "Të gjitha",
      burgers: "Burgerë",
      chicken: "Pulë",
      sides: "Shtesa",
      veggie: "Vegjetariane",
    },
    spicy: "Djegëse",
    veggie: "Vegjetariane",
    signatureEyebrow: "Arsyeja pse kthehen",
    signatureTitle: "RRËMUJË ME QËLLIM.",
    signatureCopy:
      "Dy petulla të shtypura, cheddar i shkrirë, turshi të forta dhe salca MEDO. Asgjë rastësisht. Asgjë e qetë.",
    signatureCta: "Shiko gjithë menunë",
    signatureFacts: ["2 petulla smash", "1 salcë serioze", "0 shije të qeta"],
    heatEyebrow: "Zgjidh djegësinë",
    heatTitle: "SA TRIM JE?",
    heatCopy:
      "Zgjidh nivelin para se salca të zgjedhë për ty. Shija mbetet; ndryshojnë vetëm pasojat.",
    dealsEyebrow: "Vendime të mira, bashkë",
    dealsTitle: "KOMBO QË KANË KUPTIM",
    dealsCopy: "Ushqim i vërtetë. Çmime të qarta. Pa lojëra me shkronja të vogla.",
    chooseDeal: "Shiko çfarë përmban",
    visitEyebrow: "Eja i uritur",
    visitTitle: "GJEJE MEDO NË PRISHTINË.",
    visitCopy:
      "Rr. B, Prishtinë 10000. Ha këtu, merre me vete, ose prit jashtë duke pretenduar se s’do ta provosh menjëherë.",
    directions: "Hap hartën",
    hours: "Orari i kuzhinës",
    daily: "E hënë—E diel",
    finalEyebrow: "Ende po shfleton?",
    finalTitle: "KJO ËSHTË URI.",
    finalCta: "Zgjidhe me menunë",
    footerLine: "Fast food pa asgjë për të fshehur.",
    language: "Gjuha",
    closeMenu: "Mbyll navigimin",
    openMenu: "Hap navigimin",
  },
} as const;

const categories: Category[] = ["all", "burgers", "chicken", "sides", "veggie"];

const menuItems = [
  {
    id: "dirty-double",
    name: "Dirty Double",
    category: "burgers" as Category,
    price: "€7.90",
    description: {
      en: "Double smash, cheddar, pickles, onion, shredded lettuce, MEDO sauce.",
      sq: "Dy smash, cheddar, turshi, qepë, sallatë dhe salca MEDO.",
    },
    image: "/images/medo-hero-burger.webp",
    srcSet: "/images/medo-hero-burger-960.webp 960w, /images/medo-hero-burger.webp 1536w",
    alt: "Double smash burger with cheddar, pickles and shredded lettuce",
    tone: "red",
    spicy: false,
    veggie: false,
  },
  {
    id: "firebird",
    name: "Firebird",
    category: "chicken" as Category,
    price: "€7.50",
    description: {
      en: "Crispy chicken thigh, hot honey, tangy slaw, pickles, potato bun.",
      sq: "Pulë krokante, mjaltë djegës, sallatë e thartë, turshi, bukë patateje.",
    },
    image: "/images/medo-firebird.webp",
    srcSet: "/images/medo-firebird-600.webp 600w, /images/medo-firebird.webp 1000w",
    alt: "Spicy crispy chicken sandwich with slaw and pickles",
    tone: "charcoal",
    spicy: true,
    veggie: false,
  },
  {
    id: "loaded-fries",
    name: "Loaded Medo Fries",
    category: "sides" as Category,
    price: "€5.90",
    description: {
      en: "Skin-on fries, cheddar, jalapeño, pickles, crispy onion, smoky sauce.",
      sq: "Patate me lëvore, cheddar, jalapeño, turshi, qepë krokante, salcë tymi.",
    },
    image: "/images/medo-loaded-fries.webp",
    srcSet: "/images/medo-loaded-fries-600.webp 600w, /images/medo-loaded-fries.webp 1000w",
    alt: "Tray of loaded fries with cheddar, jalapeno and crispy onions",
    tone: "yellow",
    spicy: true,
    veggie: true,
  },
  {
    id: "green-heat",
    name: "Green Heat Wrap",
    category: "veggie" as Category,
    price: "€6.90",
    description: {
      en: "Grilled halloumi, charred peppers, crunchy cabbage, herbs, pepper sauce.",
      sq: "Halloumi në skarë, speca të pjekur, lakër krokante, erëza, salcë speci.",
    },
    image: "/images/medo-halloumi-wrap.webp",
    srcSet: "/images/medo-halloumi-wrap-600.webp 600w, /images/medo-halloumi-wrap.webp 1000w",
    alt: "Grilled halloumi wrap with peppers, cabbage and fresh herbs",
    tone: "green",
    spicy: false,
    veggie: true,
  },
] as const;

const heatLevels = [
  {
    name: { en: "Easy", sq: "Lehtë" },
    line: { en: "Bright, tangy, zero drama.", sq: "E freskët, e thartë, pa dramë." },
    detail: { en: "Pickle mayo + lemon", sq: "Majonezë turshie + limon" },
    color: "#ffd84d",
  },
  {
    name: { en: "Warm", sq: "Ngrohtë" },
    line: { en: "A little spark. Still friendly.", sq: "Pak shkëndijë. Ende miqësore." },
    detail: { en: "Smoked pepper + honey", sq: "Spec i tymosur + mjaltë" },
    color: "#f28a38",
  },
  {
    name: { en: "Hot", sq: "Djegëse" },
    line: { en: "Now your drink has a job.", sq: "Tani pija ka një detyrë." },
    detail: { en: "Bird’s eye chilli + garlic", sq: "Spec i kuq + hudhër" },
    color: "#ef442d",
  },
  {
    name: { en: "MEDO", sq: "MEDO" },
    line: { en: "Bad decisions. Great story.", sq: "Vendim i keq. Histori e mirë." },
    detail: { en: "Fermented chilli + no mercy", sq: "Spec i fermentuar + pa mëshirë" },
    color: "#bb1720",
  },
] as const;

const deals = [
  {
    number: "01",
    name: "Noon Crush",
    price: "€10.90",
    items: { en: "Dirty Double · fries · soft drink", sq: "Dirty Double · patate · pije" },
    tone: "red",
  },
  {
    number: "02",
    name: "MEDO for Two",
    price: "€19.50",
    items: { en: "2 Dirty Doubles · loaded fries · 2 drinks", sq: "2 Dirty Double · loaded fries · 2 pije" },
    tone: "green",
  },
  {
    number: "03",
    name: "Late Shift",
    price: "€8.90",
    items: { en: "Firebird · skin-on fries · house dip", sq: "Firebird · patate · salca e shtëpisë" },
    tone: "yellow",
  },
] as const;

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [heat, setHeat] = useState(2);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const t = copy[language];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const heroCopyY = useTransform(scrollYProgress, [0, 1], [0, 58]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const filteredItems = useMemo(
    () =>
      activeCategory === "all"
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        window.requestAnimationFrame(() => mobileMenuButtonRef.current?.focus());
        return;
      }

      if (event.key === "Tab" && mobileOpen) {
        const links = Array.from(
          mobileNavRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? [],
        );
        const focusable = [mobileMenuButtonRef.current, ...links].filter(
          (element): element is HTMLElement => element !== null,
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const background = [
      document.querySelector("main"),
      document.querySelector("footer"),
      document.querySelector(".floating-menu-link"),
    ];

    background.forEach((element) => {
      if (mobileOpen) element?.setAttribute("inert", "");
      else element?.removeAttribute("inert");
    });

    if (mobileOpen) {
      window.requestAnimationFrame(() =>
        mobileNavRef.current?.querySelector<HTMLElement>("a[href]")?.focus(),
      );
    }

    return () => {
      document.body.style.overflow = "";
      background.forEach((element) => element?.removeAttribute("inert"));
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const closeAtDesktopBreakpoint = () => {
      if (window.innerWidth > 1180) setMobileOpen(false);
    };
    window.addEventListener("resize", closeAtDesktopBreakpoint);
    return () => window.removeEventListener("resize", closeAtDesktopBreakpoint);
  }, []);

  const motionProps = reduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.18 },
        variants: reveal,
        transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] as const },
      };

  const navLinks = [
    { href: "#menu", label: t.nav.menu },
    { href: "#our-way", label: t.nav.story },
    { href: "#deals", label: t.nav.deals },
    { href: "#visit", label: t.nav.visit },
  ];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="MEDO food home">
          <span>MEDO</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label={t.language}>
            {(["en", "sq"] as Language[]).map((option) => (
              <button
                type="button"
                key={option}
                className={language === option ? "active" : ""}
                onClick={() => setLanguage(option)}
                aria-pressed={language === option}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="header-cta" href="#menu">
            {t.order}
            <ArrowDown size={15} strokeWidth={2.5} />
          </a>
          <button
            type="button"
            ref={mobileMenuButtonRef}
            className="mobile-menu-button"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((current) => !current)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            ref={mobileNavRef}
            className="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label={t.openMenu}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                  <span>0{index + 1}</span>
                  {link.label}
                  <ArrowUpRight />
                </a>
              ))}
            </nav>
            <p>{t.open}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">
        <section className="hero" id="top" ref={heroRef}>
          <div className="concept-label">{t.concept}</div>
          <motion.div
            className="hero-media"
            style={reduceMotion ? undefined : { y: heroImageY, scale: heroScale }}
          >
            <img
              src="/images/medo-hero-burger.webp"
              srcSet="/images/medo-hero-burger-960.webp 960w, /images/medo-hero-burger.webp 1536w"
              sizes="100vw"
              alt="MEDO double smash burger on a red counter"
              width="1536"
              height="1024"
              fetchPriority="high"
            />
          </motion.div>
          <div className="hero-shade" aria-hidden="true" />

          <motion.div
            className="hero-copy"
            style={reduceMotion ? undefined : { y: heroCopyY }}
            initial={reduceMotion ? false : { opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.82, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-kicker">
              <Zap size={14} fill="currentColor" />
              {t.heroKicker}
            </p>
            <h1 className="hero-title" aria-label="MEDO food">
              <span>{t.heroTitleTop}</span>
              <span>{t.heroTitleBottom}</span>
            </h1>
            <div className="hero-summary">
              <p>{t.heroCopy}</p>
              <a className="button button-dark" href="#menu">
                {t.heroCta}
                <ChevronRight size={19} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-price-tag"
            initial={reduceMotion ? false : { opacity: 0, rotate: 4, scale: 0.7 }}
            animate={{ opacity: 1, rotate: -7, scale: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.65 }}
          >
            <span>{t.heroNote}</span>
            <strong>{t.heroPrice}</strong>
          </motion.div>

          <div className="hero-scroll-cue" aria-hidden="true">
            <span>{t.scroll}</span>
            <ArrowDown size={16} />
          </div>
        </section>

        <div className="ticker" aria-label="MEDO food highlights">
          <div className="ticker-track">
            {[0, 1].map((copyIndex) => (
              <div className="ticker-set" key={copyIndex} aria-hidden={copyIndex === 1}>
                <span>SMASHED FRESH</span><Sparkles />
                <span>SAUCED LOUD</span><Flame />
                <span>PRISHTINË MADE</span><Sparkles />
                <span>NO QUIET BITES</span><Flame />
              </div>
            ))}
          </div>
        </div>

        <section className="menu-section section-pad" id="menu">
          <motion.div className="section-heading menu-heading" {...motionProps}>
            <div>
              <p className="eyebrow"><span>01</span>{t.menuEyebrow}</p>
              <h2>{t.menuTitle}</h2>
            </div>
            <p className="section-intro">{t.menuIntro}</p>
          </motion.div>

          <div className="category-tabs" role="group" aria-label={t.filterLabel}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {t.categories[category]}
              </button>
            ))}
          </div>

          <motion.div className="menu-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.article
                  className={`menu-card tone-${item.tone}`}
                  key={item.id}
                  layout
                  initial={reduceMotion ? false : { opacity: 0, y: 25, rotate: index % 2 === 0 ? -2 : 2 }}
                  animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.96 }}
                  transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.04 }}
                >
                  <div className="menu-card-image">
                    <img
                      src={item.image}
                      srcSet={item.srcSet}
                      alt={item.alt}
                      width="1000"
                      height="1000"
                      loading="lazy"
                      sizes="(max-width: 580px) 82vw, (max-width: 1180px) 46vw, 23vw"
                    />
                    <span className="menu-index">0{index + 1}</span>
                    <div className="menu-badges">
                      {item.spicy && <span><Flame size={13} fill="currentColor" />{t.spicy}</span>}
                      {item.veggie && <span><Leaf size={13} fill="currentColor" />{t.veggie}</span>}
                    </div>
                  </div>
                  <div className="menu-card-copy">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description[language]}</p>
                    </div>
                    <strong>{item.price}</strong>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="allergen-note">
            <span aria-hidden="true">*</span>{t.allergen}
          </p>
        </section>

        <section className="signature-section section-pad" id="our-way">
          <div className="signature-grid">
            <motion.div className="signature-copy" {...motionProps}>
              <p className="eyebrow eyebrow-light"><span>02</span>{t.signatureEyebrow}</p>
              <h2>{t.signatureTitle}</h2>
              <p>{t.signatureCopy}</p>
              <a className="text-link text-link-light" href="#menu">
                {t.signatureCta}<ArrowUpRight size={19} />
              </a>

              <ul className="signature-facts">
                {t.signatureFacts.map((fact) => (
                  <li key={fact}><Check size={17} />{fact}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="signature-visual"
              initial={reduceMotion ? false : { opacity: 0, rotate: 4, scale: 0.94 }}
              whileInView={{ opacity: 1, rotate: -2, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="signature-image-wrap">
                <img
                  src="/images/medo-hero-burger.webp"
                  srcSet="/images/medo-hero-burger-960.webp 960w, /images/medo-hero-burger.webp 1536w"
                  alt="Close view of MEDO's signature double smash burger"
                  width="1536"
                  height="1024"
                  loading="lazy"
                  sizes="(max-width: 820px) 94vw, 55vw"
                />
              </div>
              <span className="ingredient-chip chip-one">LACE-EDGE BEEF</span>
              <span className="ingredient-chip chip-two">SHARP PICKLES</span>
              <span className="ingredient-chip chip-three">MEDO SAUCE</span>
              <span className="stamp" aria-hidden="true">NO<br />SHORT<br />CUTS</span>
            </motion.div>
          </div>
        </section>

        <section
          className="heat-section section-pad"
          style={{ "--heat-color": heatLevels[heat].color } as CSSProperties}
        >
          <div className="heat-orb heat-orb-one" aria-hidden="true" />
          <div className="heat-orb heat-orb-two" aria-hidden="true" />
          <motion.div className="heat-heading" {...motionProps}>
            <p className="eyebrow"><span>03</span>{t.heatEyebrow}</p>
            <h2>{t.heatTitle}</h2>
            <p>{t.heatCopy}</p>
          </motion.div>

          <div className="heat-console">
            <div className="heat-readout" aria-live="polite">
              <span className="heat-number">0{heat + 1}</span>
              <div>
                <strong>{heatLevels[heat].name[language]}</strong>
                <p>{heatLevels[heat].line[language]}</p>
                <span>{heatLevels[heat].detail[language]}</span>
              </div>
            </div>

            <div className="heat-controls" role="group" aria-label={t.heatLabel}>
              {heatLevels.map((level, index) => (
                <button
                  type="button"
                  key={level.name.en}
                  className={heat === index ? "active" : ""}
                  onClick={() => setHeat(index)}
                  aria-pressed={heat === index}
                >
                  <span>0{index + 1}</span>
                  {level.name[language]}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="deals-section section-pad" id="deals">
          <motion.div className="section-heading deals-heading" {...motionProps}>
            <div>
              <p className="eyebrow"><span>04</span>{t.dealsEyebrow}</p>
              <h2>{t.dealsTitle}</h2>
            </div>
            <p className="section-intro">{t.dealsCopy}</p>
          </motion.div>

          <div className="deals-grid">
            {deals.map((deal, index) => (
              <motion.article
                className={`deal-card tone-${deal.tone}`}
                key={deal.name}
                initial={reduceMotion ? false : { opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.09 }}
              >
                <div className="deal-topline"><span>{deal.number}</span><Sparkles size={22} /></div>
                <div>
                  <h3>{deal.name}</h3>
                  <p>{deal.items[language]}</p>
                </div>
                <div className="deal-bottom">
                  <strong>{deal.price}</strong>
                  <a href="#menu" aria-label={`${t.chooseDeal}: ${deal.name}`}><ArrowUpRight /></a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="visit-section" id="visit">
          <div className="visit-copy section-pad">
            <motion.div {...motionProps}>
              <p className="eyebrow eyebrow-light"><span>05</span>{t.visitEyebrow}</p>
              <h2>{t.visitTitle}</h2>
              <p className="visit-intro">{t.visitCopy}</p>

              <div className="visit-details">
                <div><MapPin /><span>Rr. B<br />Prishtinë 10000</span></div>
                <div><Clock3 /><span>{t.hours}<br />{t.daily} · 11:00—23:30</span></div>
              </div>

              <a
                className="button button-paper"
                href="https://www.google.com/maps/search/?api=1&query=Rr.+B,+Prishtina"
                target="_blank"
                rel="noreferrer"
              >
                {t.directions}<ArrowUpRight size={19} />
              </a>
            </motion.div>
          </div>

          <div className="map-art" aria-hidden="true">
            <div className="road road-one" />
            <div className="road road-two" />
            <div className="road road-three" />
            <div className="map-label label-center">PRISHTINË</div>
            <div className="map-label label-road">RR. B</div>
            <motion.div
              className="map-pin"
              animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <MapPin size={40} fill="currentColor" />
              <strong>MEDO</strong>
            </motion.div>
          </div>
        </section>

        <section className="final-cta section-pad">
          <p className="eyebrow"><span>06</span>{t.finalEyebrow}</p>
          <h2>{t.finalTitle}</h2>
          <a className="button button-dark button-large" href="#menu">
            {t.finalCta}<ArrowUpRight />
          </a>
          <div className="final-food-strip" aria-hidden="true">
            <img src="/images/medo-firebird.webp" srcSet="/images/medo-firebird-600.webp 600w, /images/medo-firebird.webp 1000w" alt="" width="1000" height="1000" loading="lazy" sizes="52vw" />
            <img src="/images/medo-loaded-fries.webp" srcSet="/images/medo-loaded-fries-600.webp 600w, /images/medo-loaded-fries.webp 1000w" alt="" width="1000" height="1000" loading="lazy" sizes="52vw" />
            <img src="/images/medo-halloumi-wrap.webp" srcSet="/images/medo-halloumi-wrap-600.webp 600w, /images/medo-halloumi-wrap.webp 1000w" alt="" width="1000" height="1000" loading="lazy" sizes="52vw" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">MEDO<span>FOOD</span></div>
        <div className="footer-middle">
          <p>{t.footerLine}</p>
          <p>Prishtinë, Kosovo · 2026</p>
        </div>
        <div className="footer-social">
          <Camera size={19} />
          <span>@medo.food</span>
        </div>
      </footer>

      <a className="floating-menu-link" href="#menu">
        <span>{t.nav.menu}</span>
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
