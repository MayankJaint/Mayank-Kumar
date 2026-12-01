/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Mail, ArrowUpRight, Github, Linkedin, Clock, FileText, Phone } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data';

export default function Contact() {
  const [indiaTime, setIndiaTime] = useState('--:--');

  useEffect(() => {
    const updateClock = () => {
      try {
        const timeStr = new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setIndiaTime(timeStr);
      } catch {
        setIndiaTime('--:--');
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="contact"
      className="px-6 md:px-10 py-24 md:py-36 bg-noir-soft border-t hairline"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-xs font-medium text-champagne mb-4">Contact</div>

        <h2 className="display text-5xl sm:text-7xl md:text-[5.5rem] text-ivory leading-[0.95] headline-balance max-w-4xl">
          Let&apos;s build something{' '}
          <span className="italic-serif text-champagne font-normal">together</span>.
        </h2>

        <div
          className="mt-14 pt-12 border-t hairline grid grid-cols-12 gap-8 items-start"
          id="contact-details-grid"
        >
          {/* Direct Pitch & Email */}
          <div className="col-span-12 md:col-span-5">
            <p className="text-base leading-relaxed text-stone max-w-md">
              Open to ML Engineering, Agentic AI, and Data Science roles or research
              collaborations—from Neo4j graph backends and FastAPI services to LangGraph
              RAG and federated learning workflows.
            </p>
            <a
              href={`mailto:${PERSONAL_DETAILS.email}`}
              id="contact-mail-link"
              className="inline-flex items-center gap-3 mt-7 text-xl md:text-2xl serif italic text-ivory hover:text-champagne transition-colors"
            >
              <Mail size={20} className="text-champagne shrink-0" />
              <span className="link-underline">{PERSONAL_DETAILS.email}</span>
            </a>
          </div>

          {/* Channels & Links */}
          <div className="col-span-12 sm:col-span-6 md:col-span-4 md:col-start-7">
            <div className="text-xs font-medium text-ash mb-4">
              Channels &amp; Profiles
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={PERSONAL_DETAILS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit inline-flex items-center gap-2 text-stone hover:text-champagne transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn — /in/mayankkumariitg</span>
                <ArrowUpRight size={13} className="text-ash" />
              </a>

              <a
                href={PERSONAL_DETAILS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit inline-flex items-center gap-2 text-stone hover:text-champagne transition-colors"
              >
                <Github size={15} />
                <span>GitHub — /MayankJaint</span>
                <ArrowUpRight size={13} className="text-ash" />
              </a>

              <a
                href={PERSONAL_DETAILS.resume}
                download="Mayank_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit inline-flex items-center gap-2 text-champagne hover:text-ivory font-medium transition-colors"
              >
                <FileText size={15} />
                <span>Download Resume (PDF)</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={`tel:${PERSONAL_DETAILS.phone.replace(/[^+\d]/g, '')}`}
                className="w-fit inline-flex items-center gap-2 text-stone hover:text-champagne transition-colors mono text-xs num"
              >
                <Phone size={14} />
                <span>{PERSONAL_DETAILS.phone}</span>
              </a>
            </div>
          </div>

          {/* Location & IST Clock */}
          <div className="col-span-12 sm:col-span-6 md:col-span-2 md:col-start-11 sm:text-right">
            <div className="inline-flex items-center gap-1.5 text-xs text-ash mb-2">
              <Clock size={13} className="text-champagne" />
              <span>Local Time (IST)</span>
            </div>
            <div
              className="serif text-4xl md:text-5xl font-light text-ivory num"
              id="clock-display"
            >
              {indiaTime}
            </div>
            <div className="text-xs text-ash mt-1.5">{PERSONAL_DETAILS.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
