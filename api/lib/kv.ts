import { Redis } from '@upstash/redis';

// Upstash Redis client for API routes
// Automatically reads from environment variables:
// - UPSTASH_REDIS_REST_URL
// - UPSTASH_REDIS_REST_TOKEN
export const kv = Redis.fromEnv();
