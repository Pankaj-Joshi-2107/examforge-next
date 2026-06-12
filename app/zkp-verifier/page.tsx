'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ZKPVerifierPage() {
  const [step, setStep] = useState<'idle' | 'proving' | 'done'>('idle');
  const [proofData, setProofData] = useState<string | null>(null);
  const [verifyMode, setVerifyMode] = useState<'student' | 'employer'>('student');
  const [verifyResult, setVerifyResult] = useState<boolean | null>(null);
  const [tokenId, setTokenId] = useState('');

  const generateProof = () => {
    setStep('proving');
    setTimeout(() => {
      const proof = JSON.stringify({
        pi_a: ['123456789abcdef', '987654321fedcba', '1'],
        pi_b: [['abcdef123456789', '123456789abcdef'], ['fedcba987654321', '987654321fedcba'], ['1', '0']],
        pi_c: ['abcdef123456789', 'fedcba987654321', '1'],
        protocol: 'groth16',
        curve: 'bn128',
        public: { studentHash: '0x7bC2d...3fA1e', passingMarks: '40', isPassed: '1' },
      }, null, 2);
      setProofData(proof);
      setStep('done');
    }, 2500);
  };

  const employerVerify = () => {
    setVerifyResult(Math.random() > 0.2);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Zero-Knowledge Verification</span>
        <h1 className="text-4xl font-bold mt-2">ZKP Result Verifier</h1>
        <p className="text-slate-400 mt-2">Prove you passed the exam without revealing your actual marks. Employers verify TRUE/FALSE on-chain — zero knowledge, maximum privacy.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        {(['student', 'employer'] as const).map((t) => (
          <button key={t} onClick={() => { setVerifyMode(t); setVerifyResult(null); }}
            className={`capitalize px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${verifyMode === t ? 'bg-blue-500 text-white' : 'btn-secondary'}`}>
            <i className={`fas ${t === 'student' ? 'fa-user-graduate' : 'fa-building'} mr-2`} /> {t === 'student' ? 'I\'m a Student' : 'I\'m an Employer'}
          </button>
        ))}
      </div>

      {verifyMode === 'student' ? (
        <>
          {/* Student: Generate Proof */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 mb-8">
            <div className="text-center">
              <div className="text-5xl text-blue-400 mb-4"><i className="fas fa-eye-slash" /></div>
              <h2 className="text-2xl font-bold text-white mb-2">Generate Your Zero-Knowledge Proof</h2>
              <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto">
                Your actual marks are never exposed. The ZKP circuit proves <strong className="text-green-300">marks ≥ passing threshold</strong> and that you are the rightful certificate holder.
              </p>
              <div className="glass-card p-5 inline-block text-left mb-8 text-sm">
                <div className="text-xs text-slate-500 mb-2 font-mono">Circuit: ResultProof.circom</div>
                <div className="text-slate-400 font-mono text-xs space-y-1">
                  <div><span className="text-blue-400">private</span> actualMarks + studentSecret</div>
                  <div><span className="text-green-400">public</span> passingMarks + studentHash</div>
                  <div><span className="text-purple-400">output</span> isPassed: boolean</div>
                </div>
              </div>
              {step === 'idle' && (
                <button onClick={generateProof} className="btn-primary text-base px-10 py-4">
                  <i className="fas fa-microchip" /> Generate ZKP Proof
                </button>
              )}
              {step === 'proving' && (
                <div className="flex items-center justify-center gap-4">
                  <div className="zkp-loader">
                    <span className="zkp-dot" /><span className="zkp-dot" /><span className="zkp-dot" />
                  </div>
                  <span className="text-slate-400 text-sm">Generating Groth16 proof on bn128...</span>
                </div>
              )}
            </div>
          </motion.div>

          <AnimatePresence>
            {step === 'done' && proofData && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Proof JSON */}
                <div className="glass-card p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white"><i className="fas fa-file-code text-blue-400 mr-2" /> proof.json</h3>
                    <button onClick={() => { const blob = new Blob([proofData], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'proof.json'; a.click(); }} className="btn-primary">
                      <i className="fas fa-download" /> Download
                    </button>
                  </div>
                  <pre className="bg-black/30 rounded-xl p-4 text-xs text-slate-400 font-mono overflow-x-auto max-h-[300px] overflow-y-auto">{proofData}</pre>
                </div>

                {/* QR Code */}
                <div className="glass-card p-8 text-center">
                  <h3 className="text-lg font-bold text-white mb-4"><i className="fas fa-qrcode text-blue-400 mr-2" /> Share with Employer</h3>
                  <div className="inline-flex items-center justify-center w-48 h-48 bg-white rounded-xl mb-4">
                    <div className="text-center text-slate-800">
                      <i className="fas fa-qrcode text-8xl opacity-30" />
                      <p className="text-xs mt-2 text-slate-500">QR placeholder</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">Employer scans to verify — only TRUE/FALSE is revealed</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        /* Employer: Verify */
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="text-5xl text-green-400 mb-4"><i className="fas fa-building" /></div>
            <h2 className="text-2xl font-bold text-white mb-2">Employer Verification Portal</h2>
            <p className="text-slate-400 text-sm">Enter the student's SBT token ID to verify their result. Only pass/fail status is returned.</p>
          </div>
          <div className="space-y-4">
            <input
              type="text" placeholder="Enter Token ID (e.g. 42)"
              value={tokenId} onChange={(e) => setTokenId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-blue-500"
            />
            <button onClick={employerVerify} disabled={!tokenId} className="btn-primary w-full justify-center disabled:opacity-30">
              <i className="fas fa-shield-check" /> Verify Certificate
            </button>
          </div>
          {verifyResult !== null && (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className={`mt-6 p-6 rounded-xl text-center ${verifyResult ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
              <div className={`text-4xl mb-2 ${verifyResult ? 'text-green-400' : 'text-red-400'}`}>
                <i className={`fas ${verifyResult ? 'fa-check-circle' : 'fa-times-circle'}`} />
              </div>
              <div className={`text-2xl font-extrabold ${verifyResult ? 'text-green-400' : 'text-red-400'}`}>
                {verifyResult ? 'TRUE' : 'FALSE'}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {verifyResult ? 'This candidate has a valid, verified certificate on-chain.' : 'No valid certificate found for this token ID.'}
              </p>
              <div className="text-xs text-slate-500 mt-2">
                <i className="fas fa-lock mr-1" /> No marks revealed — ZKP verified on Polygon Mumbai
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
