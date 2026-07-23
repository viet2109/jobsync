import { z } from "zod";

const envSchema = z.object({
  VITE_APP_NAME: z.string().default("JobSync"),
  VITE_API_BASE_URL: z.url().default("http://localhost:8080/api/v1"),
  VITE_WS_URL: z.string().default("http://localhost:8080/ws"),
  VITE_ENABLE_DEVTOOLS: z.coerce.boolean().default(false),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  throw new Error("Invalid environment variables");
}

export const ENV = parsed.data;

export type Env = z.infer<typeof envSchema>;
