import "dotenv/config";
import { z } from "zod";

const env = z.object({
  DATABASE_URL: z.string().min(1),
  MONGODB_URI: z.string().default("mongodb://localhost:27017/trilhadoc"),
  JWT_SECRET: z.string().min(16, "JWT_SECRET precisa ter ao menos 16 caracteres"),
  PORT: z.coerce.number().default(3333),
  WEB_ORIGIN: z.string().default(process.env.RENDER_EXTERNAL_URL ?? "http://localhost:5173"),
  NODE_ENV: z.string().default("development"),
  ALERTA_DIAS: z.coerce.number().default(7),
}).parse(process.env);

export const config = {
  ...env,
  isProd: env.NODE_ENV === "production",
  sessaoHoras: 8,
};
