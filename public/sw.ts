/// <reference lib="webworker" />

import { defaultCache } from '@serwist/next/worker';
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
import { Serwist } from 'serwist';

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: defaultCache,
  fallbacks: {
    entries: [{ url: '/offline', matcher: ({ request }) => request.mode === 'navigate' }],
  },
});

serwist.addEventListeners();

// ── Background Sync for Offline Exam Answers ──
self.addEventListener('sync', ((event: Event) => {
  const syncEvent = event as SyncEvent;
  if (syncEvent.tag === 'sync-exam-answers') {
    syncEvent.waitUntil(syncExamAnswers());
  }
}) as EventListener);

async function syncExamAnswers(): Promise<void> {
  try {
    const cache = await caches.open('exam-answers');
    const keys = await cache.keys();
    for (const req of keys) {
      const res = await cache.match(req);
      if (!res) continue;
      const payload = await res.json();
      const uploadRes = await fetch('/api/exam/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (uploadRes.ok) {
        await cache.delete(req);
      }
    }
  } catch (err) {
    console.error('[SW] Background sync failed, will retry:', err);
  }
}
