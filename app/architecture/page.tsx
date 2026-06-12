'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const layers = [
  {
    title: 'Client Layer',
    items: ['Next.js 14 (App Router)', 'RainbowKit / Wagmi', 'Serwist PWA', 'IndexedDB Offline Store'],
    color: 'text-blue-400',
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/5',
  },
  {
    title: 'API / Edge Layer',
    items: ['Next.js API Routes', 'Rate Limiting (Nginx)', 'Redis Session Queue', 'Prisma ORM'],
    color: 'text-purple-400',
    border: 'border-purple-500/30',
    bg: 'bg-purple-500/5',
  },
  {
    title: 'AI Layer',
    items: ['Gemini 2.0 Flash', 'Prompt Builder', 'Variant Generation', 'Fairness Analysis'],
    color: 'text-cyan-400',
    border: 'border-cyan-500/30',
    bg: 'bg-cyan-500/5',
  },
  {
    title: 'Blockchain Layer',
    items: ['Polygon Mumbai', 'ExamSBT (ERC-5192)', 'ZKP Circuits (Circom)', 'IPFS / Pinata Storage'],
    color: 'text-green-400',
    border: 'border-green-500/30',
    bg: 'bg-green-500/5',
  },
];

const flows = [
  { from: 'Browser', to: 'Nginx (Reverse Proxy)', arrow: '↓' },
  { from: 'Nginx (Reverse Proxy)', to: 'Next.js API Server', arrow: '↓' },
  { from: 'Next.js API Server', to: 'Gemini 2.0 Flash (Variant Gen)', arrow: '↙' },
  { from: 'Next.js API Server', to: 'Pinata IPFS (Metadata Store)', arrow: '↓' },
  { from: 'Next.js API Server', to: 'Polygon Mumbai (SBT + ZKP)', arrow: '↘' },
  { from: 'Polygon Mumbai', to: 'Circom ZKP Circuits', arrow: '↓' },
  { from: 'Redis + PostgreSQL', to: 'Next.js API Server', arrow: '↑' },
];

export default function ArchitecturePage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="mb-12">
        <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">System Architecture</span>
        <h1 className="text-4xl font-bold mt-2">ExamForge Architecture</h1>
        <p className="text-slate-400 mt-2">A zero-trust examination platform built on Next.js, Polygon blockchain, ZKP circuits, and AI-powered variant generation.</p>
      </div>

      {/* Interactive Flow Diagram */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 mb-12">
        <h2 className="text-xl font-bold text-white mb-6"><i className="fas fa-project-diagram text-blue-400 mr-2" /> Request Flow</h2>
        <div className="space-y-3">
          {flows.map((f, i) => (
            <motion.div
              key={f.from}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4"
            >
              <div className="glass-card px-4 py-2.5 text-sm text-slate-300 font-medium min-w-[200px] text-center">{f.from}</div>
              <div className="text-blue-400 text-lg">{f.arrow}</div>
              <div className="glass-card px-4 py-2.5 text-sm text-slate-300 font-medium min-w-[200px] text-center">{f.to}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Architecture Layers */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-6 border-l-4 ${layer.border} ${layer.bg}`}
          >
            <h3 className={`text-lg font-bold ${layer.color} mb-3`}>
              <i className="fas fa-layer-group mr-2" />{layer.title}
            </h3>
            <ul className="space-y-2">
              {layer.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${layer.color.replace('text-', 'bg-')}`} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Tech Stack Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card p-10 mb-8">
        <h2 className="text-xl font-bold text-white mb-6"><i className="fas fa-cubes text-blue-400 mr-2" /> Complete Tech Stack</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 text-xs uppercase tracking-widest">
                <th className="text-left p-3 font-semibold">Category</th>
                <th className="text-left p-3 font-semibold">Technology</th>
                <th className="text-left p-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Frontend', 'Next.js 14 + Tailwind', 'App Router, SSR, PWA'],
                ['Blockchain', 'Polygon Mumbai + Solidity', 'SBT minting, ZKP verification'],
                ['ZKP', 'Circom 2.0 + Groth16', 'Privacy-preserving result proofs'],
                ['AI', 'Gemini 2.0 Flash', 'Question variant generation'],
                ['Storage', 'PostgreSQL + Prisma + Redis', 'Relational DB + session queue'],
                ['IPFS', 'Pinata', 'Certificate metadata & PDF storage'],
                ['Wallet', 'RainbowKit + Wagmi', 'Wallet connect + contract interactions'],
                ['PWA', 'Serwist', 'Offline exam support + background sync'],
                ['Infra', 'Nginx + Docker', 'Reverse proxy, rate limiting, SSL'],
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="p-3 text-slate-300 font-medium">{row[0]}</td>
                  <td className="p-3 text-slate-400 font-mono text-xs">{row[1]}</td>
                  <td className="p-3 text-slate-500 text-xs">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <div className="text-center">
        <Link href="/security-dashboard" className="btn-primary text-base px-10 py-4">
          <i className="fas fa-shield" /> View Security Dashboard
        </Link>
      </div>
    </div>
  );
}
