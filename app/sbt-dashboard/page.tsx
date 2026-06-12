'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function SBTDashboardPage() {
  const [view, setView] = useState<'my' | 'verify'>('my');
  const [verifyId, setVerifyId] = useState('');
  const [verifyResult, setVerifyResult] = useState<null | { valid: boolean; owner: string }>(null);
  const [copied, setCopied] = useState(false);

  const mockTokenId = 42;
  const mockOwner = '0x7bC2d...3fA1e';

  const doVerify = () => {
    setVerifyResult(verifyId === '42'
      ? { valid: true, owner: '0x7bC2d...3fA1e' }
      : { valid: false, owner: '' });
  };

  const copyTokenId = () => {
    navigator.clipboard.writeText(mockTokenId.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Soulbound Tokens</span>
        <h1 className="text-4xl font-bold mt-2">SBT Certificate Dashboard</h1>
        <p className="text-slate-400 mt-2">Your exam certificates are minted as non-transferable SBTs (ERC-5192). Connect your wallet to view, share, and verify credentials.</p>
      </div>

      {/* Wallet Connect */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-8 mb-10 text-center">
        <ConnectButton />
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {([
          { key: 'my' as const, icon: 'fa-id-card', label: 'My Certificate' },
          { key: 'verify' as const, icon: 'fa-shield-check', label: 'Verify Token ID' },
        ]).map((t) => (
          <button key={t.key} onClick={() => { setView(t.key); setVerifyResult(null); }}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${view === t.key ? 'bg-blue-500 text-white' : 'btn-secondary'}`}>
            <i className={`fas ${t.icon} mr-2`} /> {t.label}
          </button>
        ))}
      </div>

      {view === 'my' ? (
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 max-w-lg mx-auto text-center">
          <div className="sbt-success inline-flex">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400/20 to-emerald-600/20 border border-green-500/30 flex items-center justify-center text-4xl text-green-400 mx-auto mb-4 sbt-glow">
              <i className="fas fa-certificate" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Physics: Newton&apos;s Laws</h2>
          <p className="text-sm text-slate-400 mb-1">Certificate of Completion</p>
          <p className="hash-address text-xs text-slate-500 mb-4">Token ID: #{mockTokenId}</p>

          <div className="glass-card p-4 mb-6 inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">MJ</div>
            <div className="text-left">
              <div className="text-sm text-white font-medium">Mint Receipt</div>
              <p className="hash-address text-xs text-slate-500">0x7bC2d...3fA1e</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={copyTokenId} className="btn-primary">
              <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`} />
              {copied ? 'Copied!' : 'Share Token ID'}
            </button>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span>Verified on Polygon Mumbai</span>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-white mb-4 text-center">Verify Any Certificate</h2>
          <p className="text-sm text-slate-400 text-center mb-6">Enter a token ID to verify its authenticity on-chain.</p>
          <div className="space-y-4">
            <input
              type="text" placeholder="Enter Token ID"
              value={verifyId} onChange={(e) => setVerifyId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-blue-500"
            />
            <button onClick={doVerify} disabled={!verifyId} className="btn-primary w-full justify-center disabled:opacity-30">
              <i className="fas fa-shield-check" /> Verify
            </button>
          </div>
          {verifyResult && (
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className={`mt-6 p-6 rounded-xl text-center ${verifyResult.valid ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
              <div className={`text-4xl mb-2 ${verifyResult.valid ? 'text-green-400' : 'text-red-400'}`}>
                <i className={`fas ${verifyResult.valid ? 'fa-check-circle' : 'fa-times-circle'}`} />
              </div>
              <div className={`text-xl font-extrabold ${verifyResult.valid ? 'text-green-400' : 'text-red-400'}`}>
                {verifyResult.valid ? 'VALID' : 'INVALID'}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {verifyResult.valid ? `Owned by: ${verifyResult.owner}` : 'No certificate found for this token ID'}
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
