'use client';

import { useState } from 'react';
import { ArrowUpRight, Mail, Github, Linkedin, Code, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { profile } from '@/data/profile';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '' // Bot honeypot
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim();
    const trimmedMessage = formState.message.trim();

    // Client-side validation
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedbackMessage('Please fill out all required fields (Name, Email, and Message).');
      return;
    }

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedbackMessage('Name must be at least 2 characters long.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus('error');
      setFeedbackMessage('Message must be at least 10 characters long.');
      return;
    }

    setStatus('loading');
    setFeedbackMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website: formState.website // Honeypot field
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setFeedbackMessage(data.message || 'Your message has been sent successfully!');
        setFormState({ name: '', email: '', subject: '', message: '', website: '' });
      } else {
        setStatus('error');
        setFeedbackMessage(data.error || 'Failed to submit message. Please contact me directly via email.');
      }
    } catch {
      setStatus('error');
      setFeedbackMessage('A network error occurred. Please reach out directly to ' + profile.social.email);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b-2 border-[#1A1A1A] pb-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
              09 // Let&apos;s Build Together
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#111111] leading-none">
              HAVE AN IDEA?<br />
              <span className="text-[#111111] underline decoration-[#C7FF3D] decoration-8 underline-offset-4">
                LET&apos;S BUILD IT.
              </span>
            </h2>
          </div>
          <p className="text-sm font-mono text-[#6B6B65] max-w-xs">
            Open to software engineering internships, AI/ML roles, and technical collaborations.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#6B6B65] block mb-2">
                Primary Contact Email
              </span>
              <a
                href={`mailto:${profile.social.email}`}
                className="text-xl sm:text-2xl font-bold font-mono text-[#111111] hover:text-black hover:underline decoration-[#C7FF3D] decoration-4 block break-all"
              >
                {profile.social.email}
              </a>
              <p className="text-xs text-[#6B6B65] mt-1 font-mono">
                Direct inbox · Fast response for recruiters &amp; collaborators
              </p>
            </div>

            {/* Direct Social Cards */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6B6B65] block">
                Professional Profiles
              </span>

              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-white border-2 border-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A] hover:bg-[#111111] hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-[#111111] group-hover:text-white" />
                  <div>
                    <span className="font-bold text-sm block">GitHub</span>
                    <span className="text-xs text-[#6B6B65] group-hover:text-[#AAAAAA] font-mono">
                      @Adityasri05
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#111111] group-hover:text-[#C7FF3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-white border-2 border-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A] hover:bg-[#111111] hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#111111] group-hover:text-white" />
                  <div>
                    <span className="font-bold text-sm block">LinkedIn</span>
                    <span className="text-xs text-[#6B6B65] group-hover:text-[#AAAAAA] font-mono">
                      aditya-srivastav-85776a306
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#111111] group-hover:text-[#C7FF3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-white border-2 border-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A] hover:bg-[#111111] hover:text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Code className="w-5 h-5 text-[#111111] group-hover:text-white" />
                  <div>
                    <span className="font-bold text-sm block">LeetCode</span>
                    <span className="text-xs text-[#6B6B65] group-hover:text-[#AAAAAA] font-mono">
                      championonfire_240705 (60+ Solved)
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#111111] group-hover:text-[#C7FF3D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="p-5 bg-[#C7FF3D] border-2 border-[#1A1A1A] text-black">
              <span className="text-xs font-mono font-bold uppercase tracking-wider block">
                Recruiter Quick Summary
              </span>
              <p className="text-xs font-medium mt-1 leading-relaxed">
                Available for Software Engineering, AI/ML, and Full-Stack Internships and early-career opportunities. Immediate interview availability.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white border-2 border-[#1A1A1A] p-8 sm:p-10 shadow-[8px_8px_0px_0px_#1A1A1A]">
            <h3 className="text-2xl font-black uppercase tracking-tight text-[#111111] mb-6">
              Send a Direct Message
            </h3>

            {status === 'success' && (
              <div className="mb-6 p-4 bg-[#C7FF3D] border-2 border-[#1A1A1A] text-[#111111] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-black" />
                <div>
                  <p className="font-bold text-sm">Message Delivered</p>
                  <p className="text-xs mt-0.5">{feedbackMessage}</p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 bg-[#FFE8E8] border-2 border-[#1A1A1A] text-[#111111] flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#D00000]" />
                <div>
                  <p className="font-bold text-sm text-[#900]">Submission Issue</p>
                  <p className="text-xs mt-0.5">{feedbackMessage}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" suppressHydrationWarning>
              {/* Bot trap honeypot (hidden from human users) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  suppressHydrationWarning
                  value={formState.website}
                  onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-[#111111] mb-1 font-bold">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    suppressHydrationWarning
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-3 bg-[#F5F3EE] border-2 border-[#1A1A1A] text-sm text-[#111111] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C7FF3D]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[#111111] mb-1 font-bold">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    suppressHydrationWarning
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 bg-[#F5F3EE] border-2 border-[#1A1A1A] text-sm text-[#111111] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C7FF3D]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-[#111111] mb-1 font-bold">
                  Subject / Opportunity Type
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  suppressHydrationWarning
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="e.g. Software Engineering Internship / Hirevium Discussion"
                  className="w-full px-4 py-3 bg-[#F5F3EE] border-2 border-[#1A1A1A] text-sm text-[#111111] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C7FF3D]"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[#111111] mb-1 font-bold">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  suppressHydrationWarning
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your team, project, or role..."
                  className="w-full px-4 py-3 bg-[#F5F3EE] border-2 border-[#1A1A1A] text-sm text-[#111111] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C7FF3D] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                suppressHydrationWarning
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] font-bold text-xs uppercase tracking-widest hover:bg-[#C7FF3D] hover:text-[#111111] transition-all shadow-[4px_4px_0px_0px_#1A1A1A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
