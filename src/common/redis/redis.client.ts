import Redis, { RedisOptions } from "ioredis";
import ENV from "../constants/ENV";

const options: RedisOptions = {   
  host: ENV.REDIS_HOST,
  port: Number(ENV.REDIS_PORT),
  password: ENV.REDIS_PASSWORD || undefined,
  db: ENV.REDIS_DB ? Number(ENV.REDIS_DB) : 0,
  maxRetriesPerRequest: null,
  enableReadyCheck: true,
};

if (ENV.REDIS_TLS === "true") {
  options.tls = {};
}

const redis = new Redis(options);

redis.on("connect", () => console.log("🟢 Redis connected"));
redis.on("error", (err) => console.error("🔴 Redis error", err));

export default redis;
