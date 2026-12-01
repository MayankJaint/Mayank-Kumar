/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import ProjectInkDiagram from '@/components/ui/project-ink-diagram';
import { PROJECTS } from '../data';

type FilterOption = 'all' | 'graph' | 'agentic' | 'federated' | 'analytics';

const FILTER_TABS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'graph', label: 'Graph & GNN' },
  { key: 'agentic', label: 'Agentic RAG' },
  { key: 'federated', label: 'Federated AI' },
  { key: 'analytics', label: 'Predictive ML' },
];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKey === activeFilter);

  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-32 bg-noir">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-20">
          <div>
            <div className="text-xs font-medium text-champagne mb-3">
              Selected Work
            </div>
            <h2 className="display text-4xl sm:text-6xl text-ivory headline-balance">
              Analytical systems,{' '}
              <span className="italic-serif text-champagne font-normal">
                crafted for rigor
              </span>
              .
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-noir-soft border hairline rounded-xl w-fit"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-ivory text-noir'
                      : 'text-stone hover:text-ivory hover:bg-noir-elevated'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Stack */}
        <div className="space-y-16">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="group bg-noir-soft border hairline rounded-2xl overflow-hidden"
            >
              <div className="grid grid-cols-12 items-stretch">
                {/* Interactive Diagram Panel (Left / Top) */}
                <div className="col-span-12 lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r hairline">
                  <div className="flex-1 flex border-b hairline">
                    <ProjectInkDiagram
                      projectId={project.id}
                      title={project.title}
                      subtitle={project.subtitle}
                    />
                  </div>

                  {/* Quantitative Metrics Strip */}
                  <div className="grid grid-cols-3 divide-x hairline bg-noir-elevated">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="p-4 md:p-6">
                        <div className="serif text-2xl md:text-3xl font-normal text-ivory num">
                          {metric.value}
                        </div>
                        <div className="text-xs text-ash mt-1">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Narrative & Technical Details (Right / Bottom) */}
                <div className="col-span-12 lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
                  <div>
                    {/* Unboxed typographic metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ash mb-3">
                      <span className="mono text-champagne num">{project.num}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="num">{project.year}</span>
                    </div>

                    <h3 className="serif text-2xl md:text-4xl font-normal text-ivory tracking-tight headline-balance">
                      {project.title}{' '}
                      <span className="italic-serif text-champagne font-normal">
                        — {project.subtitle}
                      </span>
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-stone">
                      {project.description}
                    </p>

                    <div className="mt-5 pt-5 border-t hairline">
                      <div className="text-xs font-medium text-ivory mb-2">
                        System Architecture
                      </div>
                      <p className="text-sm leading-relaxed text-ash">
                        {project.architectureSummary}
                      </p>
                    </div>

                    <div className="mt-5 pt-5 border-t hairline">
                      <div className="text-xs font-medium text-ivory mb-3">
                        Technical Implementation
                      </div>
                      <ul className="space-y-2.5 text-sm leading-relaxed text-stone">
                        {project.extendedDetails.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-3">
                            <span className="mono text-xs text-champagne mt-0.5 shrink-0 num">
                              0{dIdx + 1}.
                            </span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer row: Unboxed Tech Stack + Actions */}
                  <div className="pt-6 border-t hairline flex flex-col gap-5">
                    <div className="mono text-xs text-ash leading-relaxed">
                      {project.technologies.join(' · ')}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-noir-elevated hover:bg-ivory border hairline hover:border-ivory text-ivory hover:text-noir text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <Github size={15} />
                        <span>View Repository</span>
                        <ArrowUpRight size={14} />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-champagne hover:bg-ivory text-noir text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                        >
                          <ExternalLink size={15} />
                          <span>Live Streamlit App</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
