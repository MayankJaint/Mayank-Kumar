/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import AsteroidBeltPlanet from '@/components/ui/asteroid-belt-planet';
import { PERSONAL_DETAILS } from '../data';

export default function Hero() {
  const planetParams = useMemo(
    () => ({
      ink: '#f4f2ed',
      background: '#0a0a0c',
      center: [0.74, 0.46] as [number, number],
      size: 0.92,
      stipple: 'dither' as const,
      levels: 4,
      stars: 1,
      exposure: 1.05,
    }),
    []
  );

  return (
    <section id="hero-section" className="relative bg-noir overflow-hidden">
      {/* Interactive 3D Stippled Asteroid Belt Hero Canvas */}
      <AsteroidBeltPlanet
        height="min(92svh, 860px)"
        params={planetParams}
        interactive
        shatter
        reform={8000}
        className="min-h-[640px]"
        aria-label="Interactive 3D cratered planet and asteroid belt hero visual"
      >
        {/* Subtle left-side scrim so editorial typography stays high-contrast over orbiting particles */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/90 via-[#0A0A0C]/45 to-transparent"
          aria-hidden="true"
        />

        <div className="pointer-events-none relative h-full max-w-[1400px] mx-auto px-6 md:px-10 pt-24 md:pt-28 pb-10 md:pb-14 flex flex-col justify-between">
          {/* Top portfolio metadata bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b hairline text-xs text-ash"
            id="hero-meta-row"
          >
            <div>{PERSONAL_DETAILS.location}</div>
            <div>{PERSONAL_DETAILS.roleLine}</div>
          </div>

          {/* Main Portfolio Title & Editorial Statement */}
          <div className="my-auto py-8 max-w-3xl" id="hero-name-container">
            <div className="text-xs md:text-sm font-medium text-champagne mb-4">
              AI &amp; ML Engineering Portfolio
            </div>

            <h1
              id="hero-name-heading"
              data-shatter
              className="w-fit serif text-6xl sm:text-8xl lg:text-[7rem] font-medium tracking-tight text-ivory leading-[0.95]"
            >
              {PERSONAL_DETAILS.name}
            </h1>

            <h2
              id="hero-display-heading"
              data-shatter
              className="w-fit display text-2xl sm:text-4xl lg:text-[2.75rem] text-stone font-light mt-6 leading-[1.12] headline-balance max-w-2xl"
            >
              Designing <span className="italic-serif text-champagne font-normal">intelligent</span>{' '}
              graph systems, agentic RAG, and privacy-preserving ML pipelines.
            </h2>

            <p className="mt-5 text-sm md:text-[15px] leading-relaxed text-stone/90 max-w-xl">
              {PERSONAL_DETAILS.bio}
            </p>
          </div>

          {/* Bottom Editorial Columns */}
          <div
            className="grid grid-cols-12 gap-6 items-end pt-6 border-t hairline"
            id="hero-bottom-grid"
          >
            <div className="col-span-12 sm:col-span-6 md:col-span-4">
              <div className="text-xs text-ash mb-1">Current Role</div>
              <div className="text-sm text-ivory leading-relaxed">
                Data Science Intern at{' '}
                <span className="italic-serif text-champagne font-normal">
                  Infotact Solutions
                </span>
                , engineering Neo4j graph infrastructure &amp; FastAPI services.
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-4 flex items-center gap-6">
              <a
                href="#work"
                id="hero-cta-button"
                className="pointer-events-auto inline-flex items-center gap-3 group"
              >
                <span className="serif italic text-lg text-ivory group-hover:text-champagne transition-colors">
                  See work
                </span>
                <span className="w-10 h-10 rounded-full border border-ivory/35 flex items-center justify-center group-hover:bg-ivory group-hover:text-noir group-hover:border-ivory transition-colors duration-200">
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </div>

            <div className="hidden md:block md:col-span-4 text-right text-[11px] mono text-ash">
              Drag space to tilt · Grab &amp; throw a rock
            </div>
          </div>
        </div>
      </AsteroidBeltPlanet>

      {/* Full-width 4-column quantitative strip below canvas */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          id="hero-metrics-strip"
          className="py-8 border-t hairline grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div>
            <div className="serif text-3xl md:text-4xl font-normal text-ivory num">02</div>
            <div className="text-xs text-ash mt-1.5">
              Graph, RAG, Federated &amp; ML Systems
            </div>
          </div>
          <div>
            <div className="serif text-3xl md:text-4xl font-normal text-ivory num">02</div>
            <div className="text-xs text-ash mt-1.5">Data Science Internships</div>
          </div>
          <div>
            <div className="serif text-3xl md:text-4xl font-normal text-ivory num">06</div>
            <div className="text-xs text-ash mt-1.5">
              National Hackathons &amp; Pitch Events
            </div>
          </div>
          <div className="flex flex-col justify-between">
            <div className="serif text-3xl md:text-4xl font-normal text-ivory num">
              IITG × Masai
            </div>
            <a
              href={PERSONAL_DETAILS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-champagne hover:text-ivory mt-1.5 transition-colors w-fit"
            >
              <span>View Full Resume (PDF)</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
