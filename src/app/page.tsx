'use client';
import React from 'react';
import HeaderMenu from '../components/HeaderMenu';
import { NFTGrid } from '../components/nfts/NFTGrid';

/* ============================= */
/*        MAIN HOME PAGE         */
/* ============================= */
const HomePage: React.FC = () => {

  const topPadding = 'pt-[120px]';

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-start relative overflow-x-hidden font-sans bg-[#120230]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `#000000`,
          opacity: 1,
        }}
      />

      {/* Header */}
      <HeaderMenu />

      {/* Main Content */}
      <main
        className={`relative z-10 w-full max-w-7xl mx-auto flex flex-col ${topPadding} `}
      >
        <section id="hero">
          <NFTGrid />
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-8 mt-10 relative z-10">
        <p className="text-sm text-yellow-300 text-uppercase">
          THIS IS ONLY FOR TESTING PURPOSES. NOT AFILIATED WITH THE OFFICIAL JNKYZ PROJECT.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;