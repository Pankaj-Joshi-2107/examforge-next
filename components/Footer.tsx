import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm">
                <i className="fas fa-shield-halved" />
              </div>
              ExamForge<span className="text-blue-400">AI</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              ExamForge AI replaces vulnerable single-exam papers with millions of equivalent personalized assessments.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Platform</h4>
            <div className="flex flex-col gap-2">
              {[
                ['Exam Center', '/exam-center'],
                ['ZKP Verifier', '/zkp-verifier'],
                ['SBT Dashboard', '/sbt-dashboard'],
                ['Security', '/security-dashboard'],
                ['Admin Panel', '/admin'],
                ['Architecture', '/architecture'],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Resources</h4>
            <div className="flex flex-col gap-2">
              {[
                ['Offline Exam', '/offline-exam'],
                ['Verify Certificate', '/verify'],
                ['Impact Report', '/impact'],
                ['Security Whitepaper', '#'],
                ['Compliance', '#'],
              ].map(([label, href]) => (
                <Link key={label} href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Company</h4>
            <div className="flex flex-col gap-2">
              {['About Us', 'Careers', 'Contact', 'Privacy Policy', 'Terms of Service'].map((l) => (
                <a key={l} href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between text-sm text-slate-500">
          <span>&copy; {new Date().getFullYear()} ExamForge AI. All rights reserved.</span>
          <span className="security-badge">
            <span className="dot" /> System Secure
          </span>
        </div>
      </div>
    </footer>
  );
}
