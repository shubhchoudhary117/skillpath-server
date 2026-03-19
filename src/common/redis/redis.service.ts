import redis from "./redis.client";
import { RedisKeys } from "./redis.keys";

export const RedisService = {
  async get(key: string) {
    return redis.get(key);
  },

  async set(key: string, value: string | number, ttlSeconds?: number) {
    if (ttlSeconds) {
      return redis.set(key, String(value), "EX", ttlSeconds);
    }
    return redis.set(key, String(value));
  },

  async del(key: string) {
    return redis.del(key);
  },

  async expire(key: string, ttlSeconds: number) {
    return redis.expire(key, ttlSeconds);
  },

  async logoutUser(id: string, isAdmin = false) {
    const key = isAdmin ? RedisKeys.adminLogout(id) : RedisKeys.clientLogout(id);
    return this.set(key, Date.now());
  },

  async logoutAll(isAdmin = false) {
    const key = isAdmin ? RedisKeys.adminLogout() : RedisKeys.clientLogout();
    return this.set(key, Date.now());
  },
   async incr(key: string) {
    return redis.incr(key); 
  },

};
