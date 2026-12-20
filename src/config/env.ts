import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  BASE_URL: z.url(),
  BASE_API_URL: z.url(),
  USER_EMAIL1: z.email(),
  USER_PASSWORD1: z.string().min(1),
});

export const env = envSchema.parse(process.env);
