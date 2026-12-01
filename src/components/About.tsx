/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { EXPERIENCE, TECHNICAL_SKILLS, EDUCATION } from '../data';

export default function About() {
  const [activeTab, setActiveTab] = useState<'experience' | 'skills' | 'education'>('experience');
  const [gridPoints, setGridPoints] = useState<{ x: number; y: number }[]>([]);
  const [regressionLine, setRegressionLine] = useState<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    mse: string;
  }>({ x1: 5, y1: 20, x2: 95, y2: 80, mse: '0.00' });

  const computeRegression = useCallback((points: { x: number; y: number }[]) => {
    if (points.length === 0) return;
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumXX = 0;
    points.forEach((p) => {
      sumX += p.x;
      sumY += p.y;
      sumXY += p.x * p.y;
      sumXX += p.x * p.x;
    });
    const denom = points.length * sumXX - sumX * sumX || 1;
    const m = (points.length * sumXY - sumX * sumY) / denom;
    const c = (sumY - m * sumX) / points.length;

    const mseVal =
      points.reduce((acc, p) => {
        const err = p.y - (m * p.x + c);
        return acc + err * err;
      }, 0) / points.length;

    setRegressionLine({
      x1: 5,
      y1: Math.max(5, Math.min(95, m * 5 + c)),
      x2: 95,
      y2: Math.max(5, Math.min(95, m * 95 + c)),
      mse: (mseVal / 1000).toFixed(3),
    });
  }, []);

  const regeneratePoints = useCallback(() => {
    const slope = 0.55 + Math.random() * 0.35;
    const points = Array.from({ length: 12 }, (_, idx) => {
      const x = 10 + idx * 7 + (Math.random() * 6 - 3);
      const y = Math.max(10, Math.min(90, 14 + slope * x + (Math.random() * 22 - 11)));
      return { x, y };
    });
    setGridPoints(points);
    computeRegression(points);
  }, [computeRegression]);

  useEffect(() => {
    regeneratePoints();
  }, [regeneratePoints]);

  return (
    <section
      id="experience"
      className="px-6 md:px-10 py-24 md:py-32 border-t hairline bg-noir-soft"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Interactive Regression Fit Explorer */}
        <div className="col-span-12 lg:col-span-4 lg:sticky lg:top-24">
          <div className="text-xs font-medium text-champagne mb-3">
            Experience &amp; Background
          </div>
          <h2 className="display text-4xl md:text-5xl text-ivory headline-balance mb-8">
            Isolating the{' '}
            <span className="italic-serif text-champagne font-normal">signal</span>{' '}
            from the noise.
          </h2>

          <div className="bg-noir border hairline rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b hairline pb-3.5">
              <span className="text-xs font-medium text-stone">
                OLS Linear Fit Explorer
              </span>
              <button
                type="button"
                onClick={regeneratePoints}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-champagne bg-noir-soft border hairline hover:border-champagne/50 rounded-lg transition-colors duration-150"
              >
                <RefreshCw size={12} />
                <span>Resample</span>
              </button>
            </div>

            <div className="relative h-52 border-b border-l hairline">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                role="img"
                aria-label="Interactive ordinary least squares linear regression scatter plot"
              >
                {[25, 50, 75].map((g) => (
                  <line
                    key={`v-${g}`}
                    x1={g}
                    y1="0"
                    x2={g}
                    y2="100"
                    stroke="rgba(244, 242, 237, 0.06)"
                    strokeWidth="0.5"
                  />
                ))}
                {[25, 50, 75].map((g) => (
                  <line
                    key={`h-${g}`}
                    x1="0"
                    y1={g}
                    x2="100"
                    y2={g}
                    stroke="rgba(244, 242, 237, 0.06)"
                    strokeWidth="0.5"
                  />
                ))}

                <line
                  x1={regressionLine.x1}
                  y1={100 - regressionLine.y1}
                  x2={regressionLine.x2}
                  y2={100 - regressionLine.y2}
                  stroke="#F97316"
                  strokeWidth="1.5"
                  strokeDasharray="3,2"
                  className="transition-all duration-300"
                />

                {gridPoints.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={100 - p.y}
                    r="2.2"
                    fill="#F4F2ED"
                    className="transition-all duration-300"
                  />
                ))}
              </svg>
              <div className="absolute bottom-2 right-2 mono text-[11px] text-ash num">
                Normalized MSE: {regressionLine.mse}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-ash mono num">
              <span>Samples: {gridPoints.length}</span>
              <span>
                [{gridPoints[0]?.x.toFixed(0) ?? 0}, {gridPoints[0]?.y.toFixed(0) ?? 0}] → [
                {gridPoints[gridPoints.length - 1]?.x.toFixed(0) ?? 0},{' '}
                {gridPoints[gridPoints.length - 1]?.y.toFixed(0) ?? 0}]
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Segmented Tabs for Experience / Skills / Education */}
        <div className="col-span-12 lg:col-span-8" id="about">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-noir border hairline rounded-xl mb-8"
            role="tablist"
            aria-label="Background sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                activeTab === 'experience'
                  ? 'bg-ivory text-noir'
                  : 'text-stone hover:text-ivory hover:bg-noir-elevated'
              }`}
            >
              Internship Experience
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'skills'}
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                activeTab === 'skills'
                  ? 'bg-ivory text-noir'
                  : 'text-stone hover:text-ivory hover:bg-noir-elevated'
              }`}
            >
              Technical Skills
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                activeTab === 'education'
                  ? 'bg-ivory text-noir'
                  : 'text-stone hover:text-ivory hover:bg-noir-elevated'
              }`}
            >
              Education
            </button>
          </div>

          {/* Tab 1: Internship Experience */}
          {activeTab === 'experience' && (
            <div className="space-y-6">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="bg-noir border hairline rounded-2xl p-6 md:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b hairline">
                    <div>
                      <h3 className="serif text-2xl font-normal text-ivory">
                        {item.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-stone mt-1">
                        <span className="font-medium text-champagne">
                          {item.company}
                        </span>
                        {item.projectTag && (
                          <>
                            <span aria-hidden="true" className="text-ash">
                              ·
                            </span>
                            <span className="text-ash">{item.projectTag}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="mono text-xs text-ash whitespace-nowrap num">
                      {item.period}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm md:text-[15px] leading-relaxed text-stone">
                    {item.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mono text-xs text-champagne mt-1 shrink-0 num">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Technical Skills */}
          {activeTab === 'skills' && (
            <div className="bg-noir border hairline rounded-2xl p-6 md:p-8">
              <div className="divide-y hairline">
                {TECHNICAL_SKILLS.map((group) => (
                  <div
                    key={group.category}
                    className="py-5 first:pt-0 last:pb-0 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <div className="col-span-12 sm:col-span-4 text-sm font-semibold text-ivory">
                      {group.category}
                    </div>
                    <div className="col-span-12 sm:col-span-8 mono text-xs md:text-sm text-stone leading-relaxed">
                      {group.items.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Education */}
          {activeTab === 'education' && (
            <div className="bg-noir border hairline rounded-2xl divide-y hairline">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="serif text-xl font-normal text-ivory">
                      {edu.title}
                    </h3>
                    <span className="mono text-xs text-champagne whitespace-nowrap num">
                      {edu.status}
                    </span>
                  </div>
                  <div className="text-sm text-stone mt-1 font-medium">
                    {edu.institution}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ash">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
