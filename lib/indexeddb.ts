// IndexedDB schema for Offline Exam
// Stores: questions (pre-downloaded), answers (written offline), syncQueue (pending POSTs)

const DB_NAME = 'examforge-offline';
const DB_VERSION = 1;

export interface StoredQuestion {
  id: number;
  question: string;
  options: string[];
}

export interface StoredAnswer {
  questionId: number;
  selectedIndex: number;
  timestamp: number;
}

export interface SyncQueueItem {
  id?: number;
  url: string;
  method: string;
  body: string;
  createdAt: number;
  retries: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('questions')) {
        db.createObjectStore('questions', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('answers')) {
        const store = db.createObjectStore('answers', { keyPath: 'questionId' });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }
      if (!db.objectStoreNames.contains('syncQueue')) {
        const store = db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// ── Questions ──
export async function cacheQuestions(questions: StoredQuestion[]): Promise<void> {
  const db = await openDB();
  const tx = db.transaction('questions', 'readwrite');
  for (const q of questions) tx.objectStore('questions').put(q);
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getCachedQuestions(): Promise<StoredQuestion[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('questions', 'readonly');
    const req = tx.objectStore('questions').getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// ── Answers ──
export async function saveAnswer(answer: StoredAnswer): Promise<void> {
  const db = await openDB();
  const tx = db.transaction('answers', 'readwrite');
  tx.objectStore('answers').put(answer);
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getSavedAnswers(): Promise<StoredAnswer[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('answers', 'readonly');
    const req = tx.objectStore('answers').getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function clearAnswers(): Promise<void> {
  const db = await openDB();
  const tx = db.transaction('answers', 'readwrite');
  tx.objectStore('answers').clear();
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ── Sync Queue ──
export async function enqueueSync(item: Omit<SyncQueueItem, 'id' | 'retries'>): Promise<void> {
  const db = await openDB();
  const tx = db.transaction('syncQueue', 'readwrite');
  tx.objectStore('syncQueue').add({ ...item, retries: 0 });
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getSyncQueue(): Promise<SyncQueueItem[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('syncQueue', 'readonly');
    const req = tx.objectStore('syncQueue').getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function clearSyncQueue(): Promise<void> {
  const db = await openDB();
  const tx = db.transaction('syncQueue', 'readwrite');
  tx.objectStore('syncQueue').clear();
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
