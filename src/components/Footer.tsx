/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PERSONAL_DETAILS } from '../data';

export default function Footer() {
  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="app-footer"
      className="px-6 md:px-10 py-10 bg-noir text-ash border-t hairline"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div>
          © {new Date().getFullYear()} {PERSONAL_DETAILS.name}. All rights reserved.
        </div>

        <div className="flex items-center gap-6">
          <span>Set in Fraunces &amp; Plus Jakarta Sans</span>
          <a
            href="#top-anchor"
            onClick={handleBackToTop}
            className="text-ivory hover:text-champagne transition-colors font-medium"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
