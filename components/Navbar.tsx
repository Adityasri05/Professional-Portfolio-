'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Expertise' },
  { href: '#experience', label: 'Journey' },
  { href: '#community', label: 'Community' },
  { href: '#about', label: 'About' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="cinematic-nav sticky top-0 z-50 w-full border-b border-white/10">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Aditya Srivastav home" className="group inline-flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#91B4D4]/50 text-[11px] font-semibold tracking-tight text-[#C8D8E8] transition group-hover:bg-[#91B4D4]/10">AS</span>
          <span className="text-sm font-semibold tracking-[.12em] text-[#F1F0EC]">ADITYA<span className="text-[#91B4D4]">.</span></span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-xs font-medium tracking-wide text-[#969DA7] transition hover:text-[#F1F0EC]">{link.label}</a>
          ))}
          <Link href="/projects" className="text-xs font-medium tracking-wide text-[#969DA7] transition hover:text-[#F1F0EC]">Archive</Link>
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-[#E7E8EA] transition hover:border-[#91B4D4]/70 hover:bg-white/[.04]">
            Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} className="rounded-full border border-white/15 p-2 text-[#E7E8EA] sm:hidden">
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-white/10 bg-[#14171B] px-5 pb-6 pt-3 sm:hidden">
          {[...navLinks, { href: '/projects', label: 'Project archive' }].map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block border-b border-white/[.07] py-3 text-sm text-[#C8CDD4] transition hover:text-white">{link.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
