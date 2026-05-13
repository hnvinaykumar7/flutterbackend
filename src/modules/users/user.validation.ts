import { z } from "zod";

export const updateMeSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2).max(100).nullable().optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
