import Redis from 'ioredis';

const globalForRedis = globalThis as unknown as { redis: Redis };

export const redis =
  globalForRedis.redis ??
  new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: 3,
    retryStrategy(times) {
      return Math.min(times * 50, 2000);
    },
  });

if (process.env.NODE_ENV !== 'production') globalForRedis.redis = redis;

// Session queue helpers
export async function enqueueSession(examId: string, userId: string): Promise<void> {
  await redis.lpush(
    `exam:queue:${examId}`,
    JSON.stringify({ userId, status: 'queued', createdAt: Date.now() }),
  );
}

export async function dequeueSession(examId: string): Promise<{ userId: string } | null> {
  const item = await redis.rpop(`exam:queue:${examId}`);
  return item ? JSON.parse(item) : null;
}

export async function getQueueLength(examId: string): Promise<number> {
  return redis.llen(`exam:queue:${examId}`);
}
