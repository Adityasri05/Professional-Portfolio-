import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Code, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#F5F3EE] border-t-2 border-[#1A1A1A] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#2A2A2A]">
          <div>
            <span className="text-2xl font-black uppercase tracking-tight text-white font-mono block">
              {profile.name}
            </span>
            <p className="text-xs font-mono text-[#888888] mt-1">
              {profile.primaryTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#CCCCCC]">
            <a href="#work" className="hover:text-[#C7FF3D] transition-colors">Work</a>
            <a href="#capabilities" className="hover:text-[#C7FF3D] transition-colors">Capabilities</a>
            <a href="#problem-solving" className="hover:text-[#C7FF3D] transition-colors">Problem Solving</a>
            <a href="#experience" className="hover:text-[#C7FF3D] transition-colors">Experience</a>
            <a href="#community" className="hover:text-[#C7FF3D] transition-colors">Community</a>
            <Link href="/projects" className="hover:text-[#C7FF3D] transition-colors">All Projects</Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#888888]">
          <div className="flex items-center gap-4">
            <span>© 2026 Aditya Srivastav</span>
            <span>·</span>
            <span>Shri Ramswaroop Memorial College of Engineering and Management</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#CCCCCC] hover:text-[#C7FF3D] transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#CCCCCC] hover:text-[#C7FF3D] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="text-[#CCCCCC] hover:text-[#C7FF3D] transition-colors"
            >
              LeetCode
            </a>
            <a
              href={`mailto:${profile.social.email}`}
              className="text-[#CCCCCC] hover:text-[#C7FF3D] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
