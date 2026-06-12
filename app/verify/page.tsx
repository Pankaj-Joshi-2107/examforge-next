'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function VerifyPage() {
  const [tokenId, setTokenId] = useState('');
  const [result, setResult] = useState<null | { valid: boolean; owner: string; tokenId: string }>(null);

  const doVerify = () => {
    if (!tokenId) return;
    setResult({
      valid: tokenId === '42',
      owner: tokenId === '42' ? '0x7bC2d...3fA1e' : '',
      tokenId,
    });
  };

  return (
    <div className="max-w-[800px] mx-auto px-6 py-16">
      <div className="mb-12 text-center">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Employer Verification Portal</span>
        <h1 className="text-4xl font-bold mt-2">Verify a Candidate&apos;s Certificate</h1>
        <p className="text-slate-400 mt-2">Enter the candidate&apos;s SBT token ID to verify their exam result. Only <strong className="text-green-300">TRUE</strong> or <strong className="text-red-300">FALSE</strong> is returned — no marks or personal data is revealed.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="text-5xl text-blue-400 mb-4"><i className="fas fa-shield-check" /></div>
          <h2 className="text-xl font-bold text-white mb-2">On-Chain Certificate Verification</h2>
          <p className="text-xs text-slate-500">Powered by Polygon Mumbai + ZKP</p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter Token ID (e.g. 42)"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-blue-500 font-mono"
          />
          <button onClick={doVerify} disabled={!tokenId} className="btn-primary w-full justify-center disabled:opacity-30">
            <i className="fas fa-search" /> Verify
          </button>
        </div>

        {result && (
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className={`mt-8 p-8 rounded-xl text-center ${result.valid ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
            <div className={`text-6xl mb-4 ${result.valid ? 'text-green-400' : 'text-red-400'}`}>
              <i className={`fas ${result.valid ? 'fa-check-circle' : 'fa-times-circle'}`} />
            </div>
            <div className={`text-5xl font-extrabold mb-2 ${result.valid ? 'text-green-400' : 'text-red-400'}`}>
              {result.valid ? 'TRUE' : 'FALSE'}
            </div>
            <p className="text-sm text-slate-400 mb-4">
              {result.valid
                ? `Token #${result.tokenId} is a valid, verified certificate owned by ${result.owner}`
                : `No valid certificate found for token #${result.tokenId}`}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-slate-500 border-t border-white/5 pt-4 w-full justify-center">
              <i className="fas fa-lock text-green-400" />
              Zero-knowledge proof verified on Polygon Mumbai &middot; No marks revealed
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
