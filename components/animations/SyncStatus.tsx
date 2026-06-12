'use client';

import { useState, useEffect } from 'react';

export default function SyncStatus() {
  const [status, setStatus] = useState<'offline' | 'syncing' | 'synced'>('offline');

  useEffect(() => {
    setStatus('syncing');
    const t = setTimeout(() => setStatus('synced'), 2500);
    return () => clearTimeout(t);
  }, []);

  const labels = { offline: 'Offline', syncing: 'Syncing...', synced: 'Synced' };

  return (
    <div className={`sync-status ${status}`}>
      <span className="sync-dot" />
      <span className="sync-label">{labels[status]}</span>
      {status === 'synced' && <i className="fas fa-check-circle text-[10px] text-green-400 ml-0.5" />}
    </div>
  );
}
