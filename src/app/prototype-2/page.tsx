'use client'

import { useState, useEffect } from 'react'
import { Users, Lock, Menu, X, Play, ArrowRight, Sparkles, Star } from 'lucide-react'
import Link from 'next/link'

// ─── Design Tokens (Awwwards Luxury Aesthetic) ────────────────────────────────
const T = {
  bgBase:           '#030305',
  bgSurface:        '#08080c',
  bgGlass:          'rgba(20, 20, 25, 0.4)',
  accentPrimary:    '#e61a5c', // Premium vivid rose
  accentPrimaryHov: '#ff2a70',
  textPrimary:      '#ffffff',
  textSecondary:    'rgba(255, 255, 255, 0.65)',
  textMuted:        'rgba(255, 255, 255, 0.35)',
  borderSubtle:     'rgba(255, 255, 255, 0.08)',
  borderGlass:      'rgba(255, 255, 255, 0.04)',
  glowPrimary:      '0 0 60px rgba(230,26,92,0.15)',
} as const

// ─── Data ─────────────────────────────────────────────────────────────────────
const creators = [
  { name: 'Luna Ferreira', subs: '34.1K', tag: 'Exclusive', live: true,  icon: '💋', image: 'https://assets.lummi.ai/assets/QmYRmVTWfYWCxnYA863XVtUKBSQqVauDat4mJWay7GBLUZ' },
  { name: 'Isabela Costa', subs: '12.4K', tag: 'Premium',   live: false, icon: '🔥', image: 'https://assets.lummi.ai/assets/QmboG7QokqprtyV2uRCcku4nikBybQcFJD2Ko6ekNyDvMP' },
  { name: 'Vitória Alves', subs: '8.7K',  tag: 'New',       live: false, icon: '💋', image: 'https://assets.lummi.ai/assets/QmavtVqXxBgDcR177vL6cHakva66q84hdoaWmV2EtKGgbP' },
  { name: 'Camila Rocha',  subs: '19.8K', tag: 'Top',       live: true,  icon: '🔥', image: 'https://assets.lummi.ai/assets/QmSnBNMgAvBEgFTZjoE1okMequiKvAv17Fc9JPPf4XuBz6' },
]

const categories = [
  { title: 'Summer Collection', count: '1,204', span: 'md:col-span-2 md:row-span-2', image: 'https://assets.lummi.ai/assets/QmcEQKNNsWbBjxPNwAscqEpRx3pFME8H1hatkdNFcWPmCY' },
  { title: 'Intimate', count: '843', span: 'md:col-span-1 md:row-span-1', image: 'https://assets.lummi.ai/assets/QmeTa3LhKKmSu1DCZmQXMgWDoxYeAvrcYvnfbZ4cFuD1wi' },
  { title: 'Beachwear', count: '2,912', span: 'md:col-span-1 md:row-span-1', image: 'https://assets.lummi.ai/assets/Qmcz9pDvkBut9kkwa7mVaJbPEfgspHHAV49oBupgQvxBBP' },
  { title: 'VIP Exclusives', count: '450', span: 'md:col-span-2 md:row-span-1', image: 'https://assets.lummi.ai/assets/QmdY2urkoeuDQ8msNx2TfsrfRiraC6FvvPPTrpwsVjPC4s' }
]

const freshFaces = [
  { name: 'Sofia M.', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Elena V.', image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80' },
  { name: 'Chloe',    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80' },
  { name: 'Julia R.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
  { name: 'Maya',     image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=400&q=80' },
  { name: 'Valentina',image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80' },
]

// ─── Global Stylings & Fonts Insertion ────────────────────────────────────────
function BrandFonts() {
  return (
    <style dangerouslySetInnerHTML={{__html: `
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,800;1,400;1,600&display=swap');

      :root {
        --font-sans: 'Outfit', sans-serif;
        --font-serif: 'Playfair Display', serif;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background-color: ${T.bgBase};
        color: ${T.textPrimary};
        font-family: var(--font-sans);
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        overflow-x: hidden;
      }

      /* Noise Overlay */
      .noise-bg {
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.045;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      }

      /* Entrance Animations */
      .fade-up {
        opacity: 0;
        transform: translateY(30px);
        animation: fadeUpAnim 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
      }
      .fade-up-1 { animation-delay: 0.1s; }
      .fade-up-2 { animation-delay: 0.3s; }
      .fade-up-3 { animation-delay: 0.5s; }
      .fade-up-4 { animation-delay: 0.7s; }

      @keyframes fadeUpAnim {
        to { opacity: 1; transform: translateY(0); }
      }

      /* Continuous Marquee */
      .marquee-container {
        display: flex;
        width: 200%;
        animation: marquee 25s linear infinite;
      }
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }

      /* Glass Hover Glow */
      .glass-card::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1px;
        background: linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.01));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
      }

      /* Button Magnetic Feel (Stylistic shadow) */
      .btn-luxury {
        transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
      }
      .btn-luxury:hover {
        transform: translateY(-2px);
        box-shadow: 0 15px 30px -10px rgba(230,26,92,0.4);
      }

      /* Infinity Loop for Catch Me */
      .infinity-awwwards-path {
        offset-path: path("M 0 0 C 300 -250, 600 -250, 600 0 C 600 250, 300 250, 0 0 C -300 -250, -600 -250, -600 0 C -600 250, -300 250, 0 0");
        animation: infinity-move 12s cubic-bezier(0.4, 0.1, 0.6, 0.9) infinite;
      }
      @media (max-width: 768px) {
        .infinity-awwwards-path {
          offset-path: path("M 0 0 C 150 -150, 300 -150, 300 0 C 300 150, 150 150, 0 0 C -150 -150, -300 -150, -300 0 C -300 150, -150 150, 0 0");
        }
      }
      @keyframes infinity-move {
        0% { offset-distance: 0%; transform: scale(0.85); }
        25% { transform: scale(1.15) rotate(15deg); }
        50% { offset-distance: 50%; transform: scale(0.85); }
        75% { transform: scale(1.15) rotate(-15deg); }
        100% { offset-distance: 100%; transform: scale(0.85); }
      }
    `}} />
  )
}

// ─── Floating Pill Navbar ─────────────────────────────────────────────────────
function PremiumNavbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 transition-all duration-700 pointer-events-none">
      <nav
        className="pointer-events-auto flex items-center justify-between px-6 py-3 rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          width: scrolled ? '850px' : '1200px',
          maxWidth: '100%',
          background: scrolled ? 'rgba(255, 182, 193, 0.15)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        border: scrolled ? `1px solid rgba(255, 182, 193, 0.3)` : '1px solid transparent',
        boxShadow: scrolled ? '0 0 50px rgba(255, 182, 193, 0.5), inset 0 0 20px rgba(255, 182, 193, 0.2)' : 'none',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Sparkles size={18} color={T.accentPrimary} />
          <span className="text-lg font-bold tracking-widest uppsercase" style={{ fontFamily: 'var(--font-sans)' }}>
            EROS
          </span>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Creators', 'Collections', 'Membership'].map((label) => (
            <a
              key={label}
              href="#"
              className="text-xs font-semibold tracking-wide uppercase transition-colors duration-300"
              style={{ color: T.textSecondary }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = T.textPrimary }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = T.textSecondary }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          className="btn-luxury px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase"
          style={{ background: T.textPrimary, color: '#000' }}
        >
          Sign In
        </button>
      </nav>
    </div>
  )
}

// ─── Hero Section (Editorial & Glass Orb) ─────────────────────────────────────
function EditorialHero() {
  return (
    <section className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Abstract Animated Glows */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#e61a5c] rounded-full mix-blend-screen filter blur-[120px] opacity-[0.08] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-[#8a1ae6] rounded-full mix-blend-screen filter blur-[100px] opacity-[0.05]" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mt-20">
        <div className="fade-up fade-up-1 mb-6">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase" style={{ color: T.accentPrimary }}>
            The Premier Adult Destination
          </span>
        </div>

        <h1 className="flex flex-col items-center leading-[0.95] mb-10 w-full">
          <span 
            className="fade-up fade-up-2 text-[12vw] md:text-[8rem] font-bold tracking-tighter"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Exclusive
          </span>
          <span 
            className="fade-up fade-up-3 text-[14vw] md:text-[9.5rem] italic pr-4 md:pr-12 -mt-4 md:-mt-8"
            style={{ fontFamily: 'var(--font-serif)', color: T.textSecondary }}
          >
            Creators.
          </span>
        </h1>

        <p className="fade-up fade-up-4 max-w-md text-sm md:text-base leading-relaxed mb-12" style={{ color: T.textSecondary }}>
          Experience an exquisitely curated collection of premium adult content. Intimate, verified, and entirely on your terms.
        </p>

        <div className="fade-up fade-up-4 flex flex-col sm:flex-row items-center gap-4">
          <button 
            className="btn-luxury flex items-center gap-3 px-8 py-4 rounded-full text-sm font-bold bg-[#e61a5c] text-white"
          >
            <Play size={16} fill="currentColor" /> Explore Now
          </button>
          <button 
            className="btn-luxury flex items-center gap-3 px-8 py-4 rounded-full text-sm font-bold"
            style={{ border: `1px solid ${T.borderSubtle}`, color: T.textPrimary }}
          >
            View Membership <ArrowRight size={16} />
          </button>
        </div>
      </div>

    </section>
  )
}

// ─── Infinity Catch Me Dedicated Section ──────────────────────────────────────
function InfinityCatchMeSection() {
  return (
    <section className="relative w-full overflow-hidden flex flex-col items-center justify-center py-40 pointer-events-none" aria-hidden="true" style={{ minHeight: '80vh', background: T.bgBase }}>
      {/* Background Text that pulses behind */}
      <div 
        className="absolute inset-0 flex items-center justify-center z-0 opacity-40 mix-blend-screen"
        style={{ animation: 'pulse-text 3s ease-in-out infinite alternate' }}
      >
        <span 
          className="font-black italic text-center whitespace-nowrap"
          style={{ 
            fontSize: 'clamp(5rem, 15vw, 12rem)',
            color: 'rgba(255, 182, 193, 0.25)',
            fontFamily: 'var(--font-serif)',
            letterSpacing: '0.05em',
            textShadow: '0 0 50px rgba(255, 182, 193, 0.6), 0 0 100px rgba(255, 182, 193, 0.4)'
          }}
        >
          Catch Me
        </span>
      </div>

      {/* Floating Image strictly within screen bounds via offset-path */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center z-10 perspective-[1000px] pointer-events-none">
        <div className="infinity-awwwards-path pointer-events-auto">
          <div 
            className="w-32 h-32 sm:w-48 sm:h-48 rounded-full overflow-hidden flex flex-col items-center justify-center relative shadow-2xl bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://assets.lummi.ai/assets/QmRgLb7CJ5DTEwxQuGBC7yhS89bPgufAMABGQpvseJDtoo")',
              border: '4px solid rgba(255, 182, 193, 0.7)',
              boxShadow: '0 0 60px rgba(255, 182, 193, 0.8), inset 0 0 30px rgba(255, 182, 193, 0.6)',
              transform: 'rotate(0deg)'
            }}
          />
        </div>
      </div>
    </section>
  )
}

// ─── Infinite Marquee ─────────────────────────────────────────────────────────
function InfiniteMarquee() {
  const items = ['100% PRIVATE', 'VERIFIED CREATORS', 'INSTANT ACCESS', 'PREMIUM QUALITY', 'NO COMMITMENT']
  
  return (
    <div className="w-full overflow-hidden py-6 border-y" style={{ borderColor: T.borderSubtle, background: T.bgSurface }}>
      <div className="marquee-container flex items-center">
        {/* Double array for seamless loop */}
        {[...items, ...items, ...items].map((text, i) => (
          <div key={i} className="flex items-center gap-8 px-8 shrink-0">
            <span className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: T.textMuted }}>
              {text}
            </span>
            <Star size={10} color={T.accentPrimary} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Bento Creators Grid ──────────────────────────────────────────────────────
function CreatorsGallery() {
  return (
    <section className="py-32 px-6 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div>
          <h3 className="text-4xl md:text-5xl mb-4 italic" style={{ fontFamily: 'var(--font-serif)' }}>
            Trending Elite
          </h3>
          <p className="text-sm max-w-sm" style={{ color: T.textSecondary }}>
            Discover the most captivating exclusive creators making waves this week.
          </p>
        </div>
        <button 
          className="text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:gap-4 transition-all"
          style={{ color: T.accentPrimary }}
        >
          View Gallery <ArrowRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {creators.map((c, i) => (
          <div 
            key={i} 
            className="glass-card relative rounded-2xl overflow-hidden group cursor-pointer aspect-[3/4]"
            style={{ background: T.bgSurface }}
          >
            {/* Image Placeholder Background */}
            <div 
              className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105 bg-cover bg-center"
              style={{ backgroundImage: `url('${c.image}')` }}
            />

            {/* Glass Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent opacity-80" />
            
            {/* Top Tags */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
              {c.live && (
                <div className="px-3 py-1.5 rounded-full backdrop-blur-md bg-white/10 border border-white/10 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a70] animate-pulse" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Live</span>
                </div>
              )}
              <div className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md ml-auto">
                <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white/70">
                  {c.tag}
                </span>
              </div>
            </div>

            {/* Bottom Info sliding up slightly on hover */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end transform transition-transform duration-500 group-hover:-translate-y-2">
              <h4 className="text-2xl font-medium mb-1" style={{ fontFamily: 'var(--font-serif)' }}>
                {c.name} {c.icon}
              </h4>
              <p className="text-xs tracking-wider uppercase flex items-center gap-2" style={{ color: T.textSecondary }}>
                <Users size={12} /> {c.subs} Subs
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Categories Bento Grid ────────────────────────────────────────────────────
function CategoryExplorer() {
  return (
    <section className="py-20 px-6 max-w-[1400px] mx-auto w-full">
      <div className="mb-12 text-center md:text-left">
        <h3 className="text-4xl md:text-5xl mb-4 italic" style={{ fontFamily: 'var(--font-serif)' }}>
          Explore Niches
        </h3>
        <p className="text-sm max-w-lg mx-auto md:mx-0" style={{ color: T.textSecondary }}>
          Dive into meticulously categorized premium archives. Discover exactly what turns you on.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
        {categories.map((cat, i) => (
          <div 
            key={i} 
            className={`glass-card relative rounded-2xl overflow-hidden group cursor-pointer ${cat.span} transition-all duration-500 hover:-translate-y-1`}
            style={{ 
              background: T.bgSurface,
              boxShadow: '0 0 0 1px rgba(255,255,255,0.05), 0 0 30px transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 0 2px rgba(230,26,92,0.4), 0 0 40px rgba(230,26,92,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 0 1px rgba(255,255,255,0.05), 0 0 30px transparent';
            }}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03] bg-cover bg-center"
              style={{ backgroundImage: `url('${cat.image}')` }}
            />
            {/* Heavy Vignette for text readability */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent opacity-90" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-between items-end">
              <div>
                <h4 className="text-2xl md:text-3xl font-medium mb-2 transition-transform duration-500 group-hover:-translate-y-1" style={{ fontFamily: 'var(--font-serif)' }}>
                  {cat.title}
                </h4>
                <p className="text-xs tracking-widest uppercase transition-opacity duration-500 opacity-60 group-hover:opacity-100" style={{ color: T.accentPrimary }}>
                  {cat.count} Sets
                </p>
              </div>
              <div className="w-10 h-10 rounded-full backdrop-blur-md bg-white/10 flex items-center justify-center border border-white/20 transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Fresh Faces (Horizontal Ribbon) ──────────────────────────────────────────
function FreshFaces() {
  return (
    <section className="py-24 overflow-hidden" style={{ background: 'rgba(10, 10, 15, 0.4)' }}>
      <div className="max-w-[1400px] mx-auto px-6 mb-10">
        <h3 className="text-3xl md:text-4xl italic" style={{ fontFamily: 'var(--font-serif)' }}>
          Fresh Faces
        </h3>
        <p className="text-xs uppercase tracking-widest mt-2" style={{ color: T.accentPrimary }}>New Arrivals</p>
      </div>

      <div className="w-full overflow-x-auto pb-8 hide-scrollbar cursor-grab active:cursor-grabbing">
        <div className="flex gap-6 px-6 w-max">
          {freshFaces.map((face, i) => (
            <div key={i} className="flex flex-col items-center gap-4 group">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-full p-1 transition-transform duration-500 group-hover:scale-105"
                   style={{ background: `linear-gradient(135deg, ${T.accentPrimary}, transparent)` }}>
                <div 
                  className="w-full h-full rounded-full bg-cover bg-center border-4 border-[#030305]"
                  style={{ backgroundImage: `url('${face.image}')` }}
                />
              </div>
              <span className="text-sm font-bold tracking-wider" style={{ fontFamily: 'var(--font-serif)' }}>
                {face.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  )
}

// ─── VIP Experience ─────────────────────────────────────────────────────────────
function VIPExperience() {
  return (
    <section className="relative w-full py-40 px-6 flex items-center justify-center overflow-hidden">
      {/* Deep Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1512413914856-1215b04512bd?auto=format&fit=crop&w=1600&q=80")' }}
      />
      
      {/* Luxury Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030305] via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-[#030305]" />

      <div className="relative z-10 max-w-[1400px] w-full flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-6">
            <Lock size={16} color={T.accentPrimary} />
            <span className="text-xs uppercase tracking-[0.3em] font-bold" style={{ color: T.accentPrimary }}>VIP Access</span>
          </div>
          
          <h3 className="text-5xl md:text-7xl mb-6 font-bold leading-tight" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}>
            <span className="italic font-light block" style={{ fontFamily: 'var(--font-serif)' }}>Unrestricted.</span>
            Uncensored.
          </h3>
          
          <p className="text-base md:text-lg mb-10 leading-relaxed" style={{ color: T.textSecondary }}>
            Elevate your experience with the EROS VIP Pass. Gain immediate, unrestricted access to the entire private vault, exclusive livestreams, and 4k premium sets from every creator on the platform.
          </p>

          <button 
            className="btn-luxury px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase flex items-center gap-4 bg-white text-black"
          >
            Unlock Everything <ArrowRight size={18} />
          </button>
        </div>

        {/* Feature List Glass Panel */}
        <div 
          className="glass-card w-full md:w-auto p-8 md:p-12 rounded-3xl backdrop-blur-3xl"
          style={{ 
            background: 'rgba(255, 182, 193, 0.1)', 
            border: `1px solid rgba(255, 182, 193, 0.4)`,
            boxShadow: '0 0 50px rgba(255, 182, 193, 0.2), inset 0 0 30px rgba(255, 182, 193, 0.1)'
          }}
        >
          <ul className="flex flex-col gap-8">
            {[
              { title: 'Unlimited Vault Access', desc: 'Stream 10,000+ premium HD sets.' },
              { title: 'Private Messaging', desc: 'Direct, encrypted chat with verified creators.' },
              { title: 'Zero Ads / Trackers', desc: 'A completely clean, immersive experience.' }
            ].map((feat, i) => (
              <li key={i} className="flex gap-4 items-start">
                <div className="mt-1 w-2 h-2 rounded-full" style={{ background: T.accentPrimary, boxShadow: T.glowPrimary }} />
                <div>
                  <h5 className="text-base font-bold mb-1">{feat.title}</h5>
                  <p className="text-xs" style={{ color: T.textSecondary }}>{feat.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function LuxuryFooter() {
  return (
    <footer className="w-full px-6 py-12 mt-20 border-t" style={{ borderColor: T.borderSubtle, background: T.bgBase }}>
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Sparkles size={16} color={T.accentPrimary} />
          <span className="text-sm font-bold tracking-widest uppercase">EROS</span>
        </div>
        <p className="text-xs" style={{ color: T.textMuted }}>
          © 2026 Eros Stream. A Premium Experience.
        </p>
        <div className="flex gap-8">
          {['Instagram', 'Twitter', 'Privacy', 'Terms'].map((l) => (
            <a key={l} href="#" className="text-xs tracking-widest uppercase hover:text-white transition-colors" style={{ color: T.textMuted }}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Main Page Assembly ───────────────────────────────────────────────────────
export default function Prototype2() {
  return (
    <>
      <BrandFonts />
      <div className="noise-bg" />
      
      <div className="relative w-full min-h-screen selection:bg-[#e61a5c] selection:text-white">
        {/* Helper layout back button fixed bottom left */}
        <div className="fixed bottom-6 left-6 z-[60]">
          <Link
            href="/"
            className="text-xs px-4 py-2 rounded-full backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors uppercase tracking-widest font-bold"
          >
            ← Back
          </Link>
        </div>

        <PremiumNavbar />
        <EditorialHero />
        <InfinityCatchMeSection />
        <InfiniteMarquee />
        <CreatorsGallery />
        <FreshFaces />
        <CategoryExplorer />
        <VIPExperience />
        <LuxuryFooter />
      </div>
    </>
  )
}
