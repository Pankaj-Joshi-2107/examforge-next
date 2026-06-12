export default function OfflinePage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="glass-card p-12 max-w-md mx-auto text-center">
        <div className="text-6xl text-slate-500 mb-4"><i className="fas fa-wifi-slash" /></div>
        <h1 className="text-2xl font-bold text-white mb-2">You&apos;re Offline</h1>
        <p className="text-sm text-slate-400 mb-6">
          Your answers are saved locally and will sync automatically when your connection restores.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          Waiting for network...
        </div>
      </div>
    </div>
  );
}
