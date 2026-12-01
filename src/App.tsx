/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import About from './components/About';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div
      className="relative overflow-x-hidden min-h-screen bg-noir text-ivory"
      id="app-root-container"
    >
      <Header />

      <main id="top-anchor">
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Credentials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
