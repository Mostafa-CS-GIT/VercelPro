import assert from "node:assert/strict";
import { test } from "node:test";
import { envSchema } from "./env.js";

test("production environment requires an explicit CORS origin", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "production",
    MONGO_URI: "mongodb://localhost/test",
    JWT_SECRET: "a-secure-test-secret-that-is-at-least-32-characters",
  });

  assert.equal(result.success, false);
  assert.ok(result.error.issues.some((issue) => issue.path[0] === "CORS_ORIGIN"));
});

test("development environment keeps its localhost CORS fallback", () => {
  const result = envSchema.safeParse({
    NODE_ENV: "development",
    MONGO_URI: "mongodb://localhost/test",
    JWT_SECRET: "a-secure-test-secret-that-is-at-least-32-characters",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.CORS_ORIGIN, undefined);
});
