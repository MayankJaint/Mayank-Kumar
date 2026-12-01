/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowUpRight, Award, FolderOpen } from 'lucide-react';
import { CERTIFICATES, HACKATHONS, PERSONAL_DETAILS } from '../data';
import { Certificate } from '../types';
import CertificateModal from './CertificateModal';

export default function Credentials() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  return (
    <section
      id="credentials"
      className="px-6 md:px-10 py-24 md:py-32 border-t hairline bg-noir"
    >
      <div className="max-w-[1400px] mx-auto space-y-20">
        {/* Credentials Section */}
        <div>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="text-xs font-medium text-champagne mb-3">
                Credentials &amp; Certifications
              </div>
              <h2 className="display text-4xl sm:text-6xl text-ivory headline-balance">
                Verified{' '}
                <span className="italic-serif text-champagne font-normal">
                  recognitions
                </span>
                .
              </h2>
            </div>
            <p className="text-sm text-ash max-w-sm">
              Select any credential card to inspect verified domains and issuing links.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
            id="credentials-cards-grid"
          >
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCertificate(cert)}
                className="group text-left bg-noir-soft hover:bg-noir-elevated border hairline hover:border-champagne/50 rounded-2xl p-6 flex flex-col justify-between min-h-[210px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-ash mb-4">
                    <span className="capitalize text-champagne font-medium">
                      {cert.category}
                    </span>
                    <span className="mono num">{cert.year}</span>
                  </div>

                  <h3 className="serif text-xl font-normal text-ivory group-hover:text-champagne transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div className="pt-4 mt-6 border-t hairline flex items-center justify-between gap-3 text-xs">
                  <span className="text-ash truncate">{cert.issuer}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-champagne shrink-0">
                    <Award size={13} />
                    <span>Inspect</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Hackathons & Participation Section from LaTeX Resume */}
        <div className="pt-14 border-t hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-medium text-champagne mb-2">
                Hackathons &amp; Participation
              </div>
              <h3 className="serif text-2xl md:text-3xl font-normal text-ivory">
                Competitive builds &amp; pitch events
              </h3>
            </div>

            <a
              href={PERSONAL_DETAILS.hackathonArchiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ivory bg-noir-soft hover:bg-noir-elevated border hairline hover:border-champagne/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <FolderOpen size={14} className="text-champagne" />
              <span>Hackathon Certificates Archive</span>
              <ArrowUpRight size={13} className="text-ash" />
            </a>
          </div>

          <div className="bg-noir-soft border hairline rounded-2xl divide-y hairline">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x hairline">
              {HACKATHONS.slice(0, 3).map((hack) => (
                <div key={hack.name} className="p-6 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="serif text-lg font-normal text-ivory">
                      {hack.name}
                    </span>
                    <span className="mono text-xs text-ash num">{hack.year}</span>
                  </div>
                  <div className="text-sm text-ash">{hack.organizer}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x hairline">
              {HACKATHONS.slice(3, 6).map((hack) => (
                <div key={hack.name} className="p-6 flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="serif text-lg font-normal text-ivory">
                      {hack.name}
                    </span>
                    <span className="mono text-xs text-ash num">{hack.year}</span>
                  </div>
                  <div className="text-sm text-ash">{hack.organizer}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      </div>
    </section>
  );
}
