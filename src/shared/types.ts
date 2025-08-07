import z from "zod";

export const ApiCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  icon: z.string().nullable(),
  color: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const ApiSchema = z.object({
  id: z.number(),
  category_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  endpoint: z.string(),
  method: z.string(),
  headers: z.string().nullable(),
  sample_request: z.string().nullable(),
  sample_response: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const ApiTestSchema = z.object({
  id: z.number(),
  api_id: z.number(),
  request_body: z.string().nullable(),
  response_body: z.string().nullable(),
  status_code: z.number().nullable(),
  response_time: z.number().nullable(),
  tested_at: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const TestApiRequestSchema = z.object({
  api_id: z.number(),
  request_body: z.string().optional(),
});

export type ApiCategory = z.infer<typeof ApiCategorySchema>;
export type Api = z.infer<typeof ApiSchema>;
export type ApiTest = z.infer<typeof ApiTestSchema>;
export type TestApiRequest = z.infer<typeof TestApiRequestSchema>;
