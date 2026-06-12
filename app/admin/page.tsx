'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimeStagger from '@/components/animations/AnimeStagger';

const mockAudit: Array<{ action: string; user: string; time: string; type: string }> = [
  { action: 'Minted certificate #42 for 0x7bC2d...3fA1e', user: 'admin@examforge.ai', time: '2 min ago', type: 'mint' },
  { action: 'IPFS batch upload — 12 certificates pinned', user: 'admin@examforge.ai', time: '15 min ago', type: 'ipfs' },
  { action: 'Revoked certificate #18 — fraud detection trigger', user: 'system', time: '1 hr ago', type: 'revoke' },
  { action: 'Minted certificate #41 for 0x9aB3e...2cD8f', user: 'admin@examforge.ai', time: '3 hr ago', type: 'mint' },
  { action: 'IPFS batch upload — 8 certificates pinned', user: 'admin@examforge.ai', time: '6 hr ago', type: 'ipfs' },
];

export default function AdminPage() {
  const [minting, setMinting] = useState(false);
  const [revokeId, setRevokeId] = useState('');
  const [revoked, setRevoked] = useState(false);

  const batchMint = () => {
    setMinting(true);
    setTimeout(() => setMinting(false), 3000);
  };

  const doRevoke = () => {
    if (!revokeId) return;
    setRevoked(true);
    setTimeout(() => { setRevoked(false); setRevokeId(''); }, 3000);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Administration</span>
        <h1 className="text-4xl font-bold mt-2">Admin Panel</h1>
        <p className="text-slate-400 mt-2">Mint certificates, manage IPFS uploads, revoke fraudulent credentials, and monitor the audit trail.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Mint */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-8">
          <h2 className="text-xl font-bold text-white mb-2"><i className="fas fa-certificate text-green-400 mr-2" /> Mint Certificates</h2>
          <p className="text-sm text-slate-400 mb-6">Batch-mint SBT certificates for all passing candidates. Each certificate is minted on Polygon Mumbai with IPFS metadata.</p>
          <button onClick={batchMint} disabled={minting} className="btn-primary w-full justify-center disabled:opacity-30">
            {minting ? (
              <><div className="zkp-loader"><span className="zkp-dot" /><span className="zkp-dot" /><span className="zkp-dot" /></div> Minting...</>
            ) : (
              <><i className="fas fa-layer-group" /> Batch Mint All Certificates</>
            )}
          </button>
          {minting && (
            <div className="mt-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300">
              <i className="fas fa-spinner fa-spin mr-2" /> Minting 156 certificates to Polygon Mumbai...
            </div>
          )}
        </motion.div>

        {/* IPFS Upload */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-8">
          <h2 className="text-xl font-bold text-white mb-2"><i className="fas fa-cloud-upload-alt text-purple-400 mr-2" /> Batch IPFS Upload</h2>
          <p className="text-sm text-slate-400 mb-6">Upload certificate JSON metadata and PDFs to Pinata IPFS. Only the hash is stored on-chain.</p>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/5 border border-dashed border-white/10 text-center cursor-pointer hover:border-blue-500/30 transition-colors">
              <i className="fas fa-file-upload text-2xl text-slate-500 mb-2" />
              <p className="text-xs text-slate-500">Drop certificate files or click to browse</p>
            </div>
            <button className="btn-primary w-full justify-center">
              <i className="fas fa-upload" /> Upload to Pinata
            </button>
          </div>
        </motion.div>
      </div>

      {/* Revoke */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-8 mb-12">
        <h2 className="text-xl font-bold text-white mb-2"><i className="fas fa-ban text-red-400 mr-2" /> Revoke Certificate</h2>
        <p className="text-sm text-slate-400 mb-6">Revoke a fraudulent or erroneously issued certificate. The SBT is burned and marked as revoked on-chain.</p>
        <div className="flex gap-4">
          <input
            type="text" placeholder="Token ID to revoke"
            value={revokeId} onChange={(e) => setRevokeId(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-red-500"
          />
          <button onClick={doRevoke} disabled={!revokeId || revoked} className="btn-secondary text-red-400 border-red-500/20 hover:bg-red-500/10 disabled:opacity-30">
            {revoked ? <><i className="fas fa-check" /> Revoked</> : <><i className="fas fa-ban" /> Revoke</>}
          </button>
        </div>
        {revoked && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-300">
            <i className="fas fa-check-circle mr-2" /> Certificate #{revokeId} has been revoked on-chain.
          </motion.div>
        )}
      </motion.div>

      {/* Audit Log */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white"><i className="fas fa-history text-blue-400 mr-2" /> Audit Log</h2>
            <p className="text-xs text-slate-500 mt-1">All admin actions are logged and immutable</p>
          </div>
          <span className="text-xs text-slate-500">{mockAudit.length} entries</span>
        </div>
        <div className="space-y-3">
          {mockAudit.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                a.type === 'mint' ? 'bg-green-500/20 text-green-400' :
                a.type === 'ipfs' ? 'bg-purple-500/20 text-purple-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                <i className={`fas fa-${a.type === 'mint' ? 'certificate' : a.type === 'ipfs' ? 'cloud' : 'ban'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-300 truncate">{a.action}</p>
                <div className="flex gap-3 text-xs text-slate-600">
                  <span>{a.user}</span>
                  <span>{a.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
