'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X, Github, Linkedin, Code } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#work', label: 'Work' },
    { href: '#capabilities', label: 'Capabilities' },
    { href: '#problem-solving', label: 'Problem Solving' },
    { href: '#experience', label: 'Experience' },
    { href: '#community', label: 'Community' },
    { href: '#about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F5F3EE]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Zone 1: Editorial wordmark (name removed) */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-base sm:text-lg font-black tracking-tight text-[#111111] hover:opacity-80 transition-opacity uppercase font-mono group"
        >
          <span className="w-2.5 h-2.5 bg-[#C7FF3D] border border-[#1A1A1A] group-hover:bg-[#111111] transition-colors shrink-0" />
          <span>PORTFOLIO</span>
          <span className="hidden sm:inline-block text-[11px] font-normal text-[#6B6B65] border-l border-[#1A1A1A]/20 pl-2">
            ENGINEERING &amp; AI
          </span>
        </Link>

        {/* Zone 2: 4-6 clean text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs sm:text-sm font-medium tracking-wide uppercase text-[#6B6B65]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#111111] transition-colors relative py-1 hover:underline underline-offset-4 decoration-2 decoration-[#111111]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/projects"
            className="hover:text-[#111111] transition-colors relative py-1 hover:underline underline-offset-4 decoration-2 decoration-[#111111]"
          >
            All Projects
          </Link>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 text-[#111111] hover:bg-[#111111]/5 rounded-lg transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode Profile"
            className="p-2 text-[#111111] hover:bg-[#111111]/5 rounded-lg transition-colors"
          >
            <Code className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#111111] bg-[#C7FF3D] border border-[#1A1A1A] rounded-none hover:bg-[#111111] hover:text-white transition-all shadow-[2px_2px_0px_0px_#1A1A1A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none whitespace-nowrap"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href="#contact"
            className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#C7FF3D] border border-[#1A1A1A] text-black"
          >
            Contact
          </a>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="p-2 text-[#111111] focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#1A1A1A]/10 bg-[#F5F3EE] px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-2 pt-2 border-t border-[#1A1A1A]/10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-[#111111] hover:text-[#6B6B65] py-2 border-b border-[#1A1A1A]/5"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-[#111111] hover:text-[#6B6B65] py-2 border-b border-[#1A1A1A]/5"
            >
              All Projects Archive
            </Link>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[#1A1A1A]/20 bg-white"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[#1A1A1A]/20 bg-white"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[#1A1A1A]/20 bg-white"
            >
              <Code className="w-4 h-4" />
              <span>LeetCode</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
