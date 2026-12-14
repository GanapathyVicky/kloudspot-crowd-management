import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .transform((value) => (value.length === 0 ? undefined : value))
  .refine((value) => {
    if (value === undefined) return true;

    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }, "NEXT_PUBLIC_API_BASE_URL must be a valid URL");

const booleanFlag = z
  .enum(["true", "false"])
  .transform((value) => value === "true");

const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: optionalUrl,
  NEXT_PUBLIC_USE_MOCK_DATA: booleanFlag,
});

export type AppEnvironment = z.infer<typeof envSchema>;

export const env: AppEnvironment = envSchema.parse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  NEXT_PUBLIC_USE_MOCK_DATA: process.env.NEXT_PUBLIC_USE_MOCK_DATA ?? "false",
});
