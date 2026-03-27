'use client'

import { useState } from 'react'
import { Play, Lock, Star, X, Menu, ChevronRight, Crown, Users } from 'lucide-react'
import Link from 'next/link'

const creators = [
  { name: 'Luna Ferreira', subs: '12.4K', tag: 'Premium', initial: 'L', grad: 'linear-gradient(135deg, #7c5a1e, #c9a84c)' },
  { name: 'Isabela Costa', subs: '8.7K', tag: 'Novo', initial: 'I', grad: 'linear-gradient(135deg, #3d2a0e, #a07830)' },
  { name: 'Vitória Alves', subs: '34.1K', tag: 'Top', initial: 'V', grad: 'linear-gradient(135deg, #5c4010, #e8d5a3)' },
  { name: 'Camila Rocha', subs: '5.2K', tag: 'Exclusivo', initial: 'C', grad: 'linear-gradient(135deg, #2a1a06, #8b6020)' },
  { name: 'Jade Mendes', subs: '19.8K', tag: 'Premium', initial: 'J', grad: 'linear-gradient(135deg, #6b4a18, #d4aa5c)' },
]

const tagColors: Record<string, string> = {
  Premium: '#c9a84c',
  Top: '#e8d5a3',
  Novo: '#a0a0a0',
  Exclusivo: '#c9a84c',
}

function Navbar({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
      style={{
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(201,168,76,0.1)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <span
          className="text-2xl font-black tracking-[0.15em] gold-text"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          EROS
        </span>
        <span className="text-xs text-gray-700 tracking-widest hidden sm:block pt-0.5">STREAM</span>
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-10">
        {['Início', 'Creators', 'Planos'].map((l) => (
          <a
            key={l}
            href="#"
            className="text-sm text-gray-500 hover:text-white transition-colors duration-300 tracking-wider"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
          >
            {l}
          </a>
        ))}
        <a
          href="#"
          className="text-sm text-gray-500 hover:text-white transition-colors duration-300 tracking-wider"
          style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
        >
          Entrar
        </a>
      </div>

      {/* CTA */}
      <div className="hidden md:flex items-center gap-4">
        <button
          className="text-xs font-semibold px-6 py-2.5 rounded-sm tracking-widest transition-all duration-300 hover:shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #c9a84c, #a0801e)',
            color: '#000',
            letterSpacing: '0.12em',
            boxShadow: '0 0 0 0 rgba(201,168,76,0)',
            fontFamily: 'Inter, sans-serif',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(201,168,76,0.35)'
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 0 0 rgba(201,168,76,0)'
          }}
        >
          ASSINAR AGORA
        </button>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-gray-400 hover:text-white transition-colors"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-16 left-0 right-0 flex flex-col px-6 py-6 gap-5"
          style={{
            background: 'rgba(0,0,0,0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(201,168,76,0.15)',
          }}
        >
          {['Início', 'Creators', 'Planos', 'Entrar'].map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm text-gray-400 hover:text-white transition-colors tracking-wider"
              onClick={() => setMenuOpen(false)}
            >
              {l}
            </a>
          ))}
          <button
            className="text-xs font-semibold py-3 tracking-widest mt-2"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #a0801e)', color: '#000' }}
          >
            ASSINAR AGORA
          </button>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-16 overflow-hidden"
      style={{ background: '#000000' }}
    >
      {/* Cinematic background layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.06) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 80%, rgba(201,168,76,0.04) 0%, transparent 50%)',
        }}
      />
      {/* Vertical cinematic lines */}
      <div
        className="absolute right-0 top-0 bottom-0 w-px pointer-events-none hidden lg:block"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.15), transparent)' }}
      />

      {/* Right side — cinematic image placeholder */}
      <div
        className="absolute right-0 top-0 bottom-0 w-2/5 hidden lg:block pointer-events-none overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #0a0805 0%, #1a1205 40%, #0d0902 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to left, transparent 0%, #000 100%)',
          }}
        />
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(201,168,76,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Gold accent corner */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #c9a84c 0%, transparent 70%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-px" style={{ background: '#c9a84c' }} />
          <span
            className="text-xs uppercase tracking-[0.3em]"
            style={{ color: '#c9a84c', fontFamily: 'Inter, sans-serif' }}
          >
            Conteúdo Sem Censura
          </span>
        </div>

        <h1
          className="font-black text-white leading-[1.05] mb-8"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            letterSpacing: '-0.02em',
          }}
        >
          O prazer que você{' '}
          <span className="gold-text italic">merece,</span>
          <br />
          sem compromisso.
        </h1>

        <p
          className="text-gray-400 mb-10 leading-relaxed max-w-lg"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.05rem' }}
        >
          Acesse os criadores mais exclusivos do Brasil. Conteúdo premium, entregue com discrição. Cancele quando quiser.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <button
            className="group flex items-center justify-center gap-3 px-8 py-4 font-semibold text-sm tracking-widest transition-all duration-300 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #a0801e)',
              color: '#000',
              letterSpacing: '0.1em',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 40px rgba(201,168,76,0.4)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none'
            }}
          >
            <Crown size={16} />
            ASSINAR AGORA — R$29/mês
          </button>
          <button
            className="flex items-center justify-center gap-3 px-8 py-4 text-sm tracking-widest transition-all duration-300"
            style={{
              border: '1px solid rgba(201,168,76,0.3)',
              color: '#c9a84c',
              letterSpacing: '0.1em',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,168,76,0.7)'
              ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,168,76,0.05)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,168,76,0.3)'
              ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
            }}
          >
            <Play size={14} />
            VER PRÉVIA GRATUITA
          </button>
        </div>

        {/* Trust row */}
        <div
          className="flex flex-wrap gap-6 text-xs"
          style={{ color: '#4a4035', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
        >
          {[
            { icon: '🔒', label: 'Pagamento Seguro' },
            { icon: '✓', label: 'Cancele Quando Quiser' },
            { icon: '◈', label: '+10.000 Criadores' },
            { icon: '★', label: 'Conteúdo Verificado' },
          ].map(({ icon, label }) => (
            <span key={label} className="flex items-center gap-2">
              <span style={{ color: '#c9a84c' }}>{icon}</span>
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #000, transparent)' }}
      />
    </section>
  )
}

function FeaturedCreators() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24" style={{ background: '#000' }}>
      {/* Section header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <p
            className="text-xs uppercase tracking-[0.3em] mb-3"
            style={{ color: '#c9a84c', fontFamily: 'Inter, sans-serif' }}
          >
            Seleção Exclusiva
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '-0.02em' }}
          >
            Criadores em Destaque
          </h2>
        </div>
        <button
          className="hidden md:flex items-center gap-2 text-xs tracking-widest transition-all duration-300 hover:gap-3"
          style={{ color: '#c9a84c', fontFamily: 'Inter, sans-serif' }}
        >
          VER TODOS <ChevronRight size={14} />
        </button>
      </div>

      {/* Horizontal scroll */}
      <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
        {creators.map((creator) => (
          <CreatorCard key={creator.name} creator={creator} />
        ))}
      </div>
    </section>
  )
}

function CreatorCard({ creator }: { creator: typeof creators[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="flex-shrink-0 flex flex-col items-center gap-4 p-6 rounded-sm cursor-pointer transition-all duration-500 w-48"
      style={{
        background: hovered ? 'rgba(201,168,76,0.04)' : '#0a0a0a',
        boxShadow: hovered
          ? 'inset 0 0 60px rgba(201,168,76,0.07), 0 20px 60px rgba(0,0,0,0.5)'
          : 'inset 0 0 30px rgba(0,0,0,0.3)',
        border: `1px solid ${hovered ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.04)'}`,
        transform: hovered ? 'translateY(-4px)' : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Avatar */}
      <div className="relative">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black transition-all duration-500"
          style={{
            background: creator.grad,
            color: '#000',
            fontFamily: 'Playfair Display, serif',
            boxShadow: hovered ? `0 0 30px rgba(201,168,76,0.3)` : 'none',
          }}
        >
          {creator.initial}
        </div>
        {/* Tag badge */}
        <span
          className="absolute -bottom-1 -right-1 text-xs px-2 py-0.5 rounded-sm font-semibold"
          style={{
            background: '#0a0a0a',
            border: `1px solid ${tagColors[creator.tag] || '#c9a84c'}`,
            color: tagColors[creator.tag] || '#c9a84c',
            fontSize: '0.6rem',
            letterSpacing: '0.08em',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {creator.tag.toUpperCase()}
        </span>
      </div>

      {/* Name */}
      <div className="text-center">
        <p
          className="text-white font-semibold text-sm"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {creator.name}
        </p>
        <p
          className="flex items-center justify-center gap-1 mt-1"
          style={{ color: '#5a4a2a', fontSize: '0.7rem', fontFamily: 'Inter, sans-serif' }}
        >
          <Users size={10} />
          {creator.subs} assinantes
        </p>
      </div>

      {/* CTA */}
      <button
        className="w-full py-2 text-xs tracking-widest transition-all duration-300"
        style={{
          border: '1px solid rgba(201,168,76,0.2)',
          color: hovered ? '#000' : '#c9a84c',
          background: hovered ? 'linear-gradient(135deg, #c9a84c, #a0801e)' : 'transparent',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '0.08em',
        }}
      >
        VER PERFIL
      </button>
    </div>
  )
}

function FeaturedContent() {
  const items = [
    { label: 'Novos Uploads', count: '840+', sub: 'esta semana' },
    { label: 'Ao Vivo Agora', count: '127', sub: 'criadores online' },
    { label: 'Conteúdo Exclusivo', count: '99%', sub: 'somente aqui' },
  ]

  return (
    <section
      className="py-24 px-6 md:px-16 lg:px-24 relative overflow-hidden"
      style={{ background: '#040302' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="grid md:grid-cols-3 gap-px relative z-10" style={{ border: '1px solid rgba(201,168,76,0.08)' }}>
        {items.map(({ label, count, sub }, i) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center py-16 px-8 text-center transition-all duration-500 group cursor-default"
            style={{
              borderRight: i < 2 ? '1px solid rgba(201,168,76,0.08)' : 'none',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = 'rgba(201,168,76,0.03)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = 'transparent'
            }}
          >
            <span
              className="block text-5xl font-black mb-2 gold-text"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {count}
            </span>
            <span
              className="block text-white font-semibold text-sm mb-1 tracking-wider"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {label}
            </span>
            <span
              className="text-xs tracking-wide"
              style={{ color: '#4a3a20', fontFamily: 'Inter, sans-serif' }}
            >
              {sub}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function PlansCTA() {
  return (
    <section
      className="py-32 px-6 md:px-16 lg:px-24 relative overflow-hidden"
      style={{ background: '#000' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.2), transparent)' }}
      />

      <div className="max-w-2xl mx-auto text-center">
        <p
          className="text-xs uppercase tracking-[0.3em] mb-6"
          style={{ color: '#c9a84c', fontFamily: 'Inter, sans-serif' }}
        >
          Acesso Completo
        </p>
        <h2
          className="font-black text-white mb-6 leading-tight"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '-0.02em',
          }}
        >
          Tudo por menos de um café por dia
        </h2>
        <p
          className="text-gray-600 mb-12 leading-relaxed max-w-md mx-auto"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Sem anúncios. Sem interruções. Acesso ilimitado a todos os criadores e conteúdos exclusivos da plataforma.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="px-10 py-4 font-semibold text-sm tracking-widest transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #a0801e)',
              color: '#000',
              letterSpacing: '0.1em',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 40px rgba(201,168,76,0.4)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none'
            }}
          >
            COMEÇAR AGORA — R$29/MÊS
          </button>
          <button
            className="px-10 py-4 text-sm tracking-widest transition-all duration-300"
            style={{
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#666',
              letterSpacing: '0.08em',
              fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.15)'
              ;(e.currentTarget as HTMLButtonElement).style.color = '#999'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)'
              ;(e.currentTarget as HTMLButtonElement).style.color = '#666'
            }}
          >
            VER PLANOS
          </button>
        </div>

        <p
          className="mt-8 text-xs flex items-center justify-center gap-2"
          style={{ color: '#3a2e1a', fontFamily: 'Inter, sans-serif' }}
        >
          <Lock size={10} />
          Cobrança discreta · Sem contrato · Cancele a qualquer momento
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer
      className="py-10 px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-4"
      style={{
        borderTop: '1px solid rgba(201,168,76,0.06)',
        background: '#000',
      }}
    >
      <span
        className="text-xl font-black tracking-[0.15em] gold-text"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        EROS
      </span>
      <p
        className="text-xs text-center"
        style={{ color: '#2a2218', fontFamily: 'Inter, sans-serif', letterSpacing: '0.08em' }}
      >
        © 2025 Eros Stream · erosstream.com.br · Todos os direitos reservados
      </p>
      <div className="flex gap-6">
        {['Privacidade', 'Termos', 'Suporte'].map((l) => (
          <a
            key={l}
            href="#"
            className="text-xs transition-colors duration-200 hover:text-white"
            style={{ color: '#3a2e1a', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
          >
            {l}
          </a>
        ))}
      </div>
    </footer>
  )
}

export default function Prototype1() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      {/* Back link */}
      <div
        className="fixed bottom-6 left-6 z-50"
      >
        <Link
          href="/"
          className="text-xs px-3 py-2 rounded-sm transition-all duration-300 flex items-center gap-2 hover:opacity-100 opacity-40 hover:opacity-100"
          style={{
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.2)',
            color: '#c9a84c',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.08em',
          }}
        >
          ← VOLTAR
        </Link>
      </div>

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <FeaturedCreators />
      <FeaturedContent />
      <PlansCTA />
      <Footer />
    </div>
  )
}
