'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import clsx from 'clsx';

const links = [
  { href: '/', label: 'Home' },
  { href: '/exam-center', label: 'Exam Center' },
  { href: '/zkp-verifier', label: 'ZKP Verify' },
  { href: '/sbt-dashboard', label: 'SBT Wallet' },
  { href: '/security-dashboard', label: 'Security' },
  { href: '/admin', label: 'Admin' },
  { href: '/architecture', label: 'Architecture' },
  { href: '/impact', label: 'Impact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-navy-900/95 shadow-lg border-b border-white/10'
          : 'bg-navy-900/85 backdrop-blur-xl border-b border-white/5',
      )}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm">
            <i className="fas fa-shield-halved" />
          </div>
          ExamForge<span className="text-blue-400">AI</span>
        </Link>

        <div className="hidden xl:flex items-center gap-1 overflow-x-auto">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={clsx(
                'px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
                pathname === l.href
                  ? 'text-white bg-white/10'
                  : 'text-slate-400 hover:text-white hover:bg-white/5',
              )}
            >
              {l.label}
            </Link>
          ))}
          <div className="ml-2 shrink-0 flex items-center">
            <div className="rk-glass-wrapper">
              <ConnectButton accountStatus="address" chainStatus="icon" showBalance={false} />
            </div>
          </div>
        </div>

        <button className="xl:hidden text-white text-xl shrink-0" onClick={() => setOpen(!open)}>
          <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`} />
        </button>
      </div>

      {open && (
        <div className="xl:hidden bg-navy-900/98 backdrop-blur-xl border-b border-white/10 px-6 py-4 max-h-[80vh] overflow-y-auto">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={clsx(
                'block px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === l.href
                  ? 'text-white bg-white/10'
                  : 'text-slate-400 hover:text-white',
              )}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3">
            <div className="rk-glass-wrapper">
              <ConnectButton accountStatus="address" chainStatus="icon" showBalance={false} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
