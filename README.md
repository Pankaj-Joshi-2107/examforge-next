
# 🚀 ExamForge AI — Zero-Trust Examination Platform

**Zero-trust examination architecture. No master paper. No mass leak. No compromised exam.**

ExamForge replaces a single vulnerable master paper with millions of AI-generated personalized assessments. Every student gets a unique paper testing the same concepts. ZKP circuits prove results without revealing marks. Credentials are minted as non-transferable SBTs (ERC-5192) on-chain.

---

## 🎯 The Problem

CBSE 2026, NEET 2026 — every year, a single master paper is stolen and millions of students pay the price. Paper leaks fuel a ₹10Cr+ black market, destroy careers, and undermine trust in the education system.

## 💡 The Solution

| Pillar | What it does |
|--------|-------------|
| **Variant Intelligence** | AI generates millions of unique question variants from a single concept template |
| **Zero-Knowledge Proofs** | Students prove they passed without revealing their marks; ZKP circuits verify on-chain |
| **Soulbound Credentials** | Exam certificates are minted as non-transferable SBTs (ERC-5192); employers verify TRUE/FALSE on-chain |

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 (App Router), Tailwind CSS, GSAP, anime.js, Chart.js |
| **Blockchain** | Hardhat, Solidity (OpenZeppelin v5), Polygon Mumbai, RainbowKit, Wagmi |
| **ZKP** | Circom 2.0, Groth16 |
| **Storage** | Pinata IPFS, IndexedDB (offline-first) |
| **AI** | Gemini API (variant generation) |
| **Infra** | Nginx, PostgreSQL, Redis, Serwist PWA |

---

## 📄 Pages

- **Landing** — Crisis hero, GSAP word-split, feature pillars, India-Japan pitch, trust badges
- **Exam Center** — Create/manage exam sessions with progress tracking
- **Live Exam** — 10-question bank, timer, keyboard shortcuts, scoring
- **Templates** — Subject filter, search, template cards
- **Variants** — AI variant generator with quality assurance metrics
- **Fairness** — Difficulty scoring, pass thresholds, distribution charts
- **Analytics** — Doughnut/Line/Bar charts, KPI cards, activity feed
- **Dashboard** — Risk meter comparing traditional vs ExamForge model
- **ZKP Verifier** — Proof generation + download, employer verify (TRUE/FALSE only)
- **SBT Dashboard** — Wallet connect, certificate card, share/verify token ID
- **Admin** — Batch mint with ZKP loader, IPFS upload, certificate revocation
- **Offline Exam** — PWA install, IndexedDB storage, background sync
- **Security** — Hash-chain audit trail, live threat meter, collusion scoring
- **Architecture** — Interactive flow diagram, 4-layer grid, tech stack table
- **Impact** — Crisis timeline, counters, social impact metrics
- **Verify** — Employer-only verification portal (TRUE/FALSE, no marks revealed)

---

## 🏛 Architecture

```
Student → AI Variant Generation → ZKP Circuit → Polygon Mumbai → SBT Mint
                                      ↓
                              Employer Verify Portal
                              (TRUE/FALSE only — no marks)
```

---

## ⚡ Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Add NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID (required for RainbowKit)

# Run dev server
npm run dev
# → http://localhost:3000
```

### 🔐 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | Yes | WalletConnect Cloud project ID |
| `GEMINI_API_KEY` | No* | Gemini AI for variant generation |
| `PINATA_API_KEY` / `PINATA_SECRET_KEY` | No* | Pinata IPFS uploads |

*App runs with mock data without these.

---

## 🧾 Smart Contracts

- **ExamSBT.sol** — ERC-5192 soulbound token; mint, revoke with reason, public verify
- **ResultProof.circom** — ZKP circuit; proves marks ≥ threshold without revealing actual marks (Poseidon hash + GreaterEqThan)

---

## 🌐 Offline-First

IndexedDB stores questions, answers, and a sync queue. Service worker handles background sync when connectivity resumes. All animations respect `prefers-reduced-motion`.

---

## 📜 License

MIT

---

If you'd like, I can also add a LICENSE file, a nice project badge header, or switch the default branch to `main` and enable a basic GitHub Actions CI workflow. ✨
