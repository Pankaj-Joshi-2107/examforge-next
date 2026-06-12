export default function HashChain({ blocks = 8 }: { blocks?: number }) {
  const hashChars = 'abcdef0123456789';
  const randomHash = () => Array.from({ length: 8 }, () => hashChars[Math.floor(Math.random() * hashChars.length)]).join('');

  return (
    <div className="glass-card p-5 inline-flex flex-col gap-3">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <i className="fas fa-link text-blue-400" />
        Blockchain Audit Trail
      </div>
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex items-center gap-2 flex-wrap">
          <span className="hash-address text-xs text-slate-600 min-w-[72px]">{randomHash()}</span>
          <div className="hash-chain">
            {Array.from({ length: blocks }).map((_, i) => (
              <div key={i} className="hash-block" />
            ))}
          </div>
          <span className="hash-address text-xs text-blue-300/70">{randomHash()}</span>
        </div>
      ))}
    </div>
  );
}
