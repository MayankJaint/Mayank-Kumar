/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X, ArrowUpRight, ShieldCheck, Calendar } from 'lucide-react';
import { Certificate } from '../types';
import { PERSONAL_DETAILS } from '../data';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-noir/80 backdrop-blur-sm"
      onClick={onClose}
      id="certificate-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
    >
      <div
        className="relative w-full max-w-xl bg-noir-soft text-ivory p-7 md:p-10 border hairline rounded-2xl shadow-2xl modal-enter"
        onClick={(e) => e.stopPropagation()}
        id="certificate-modal-content"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-lg text-ash hover:text-ivory hover:bg-noir-elevated transition-colors"
          aria-label="Close certificate modal"
        >
          <X size={18} />
        </button>

        <div className="pb-6 border-b hairline pr-10">
          <div className="text-xs font-medium text-champagne mb-2 capitalize">
            {certificate.category} Credential
          </div>
          <h3
            id="certificate-modal-title"
            className="serif text-2xl md:text-3xl font-normal text-ivory tracking-tight"
          >
            {certificate.title}
          </h3>
          <div className="text-sm text-stone mt-1.5">{certificate.issuer}</div>
        </div>

        <div className="py-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-noir border hairline rounded-xl">
              <div className="flex items-center gap-1.5 text-xs text-ash">
                <Calendar size={13} className="text-champagne" />
                <span>Timeframe</span>
              </div>
              <div className="mono text-sm font-medium text-ivory mt-1.5 num">
                {certificate.year}
              </div>
            </div>

            <div className="p-4 bg-noir border hairline rounded-xl">
              <div className="flex items-center gap-1.5 text-xs text-ash">
                <ShieldCheck size={13} className="text-champagne" />
                <span>Recipient</span>
              </div>
              <div className="text-sm font-medium text-ivory mt-1.5">
                {PERSONAL_DETAILS.name}
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-ash mb-2">
              Verified Competencies
            </div>
            <div className="mono text-xs text-stone leading-relaxed">
              {certificate.skillsVerified.join(' · ')}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t hairline flex flex-wrap items-center justify-between gap-4">
          <span className="mono text-xs text-ash">
            ID: MK-{certificate.id.toUpperCase()}
          </span>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ivory hover:bg-champagne text-noir rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Open Credential Document</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
