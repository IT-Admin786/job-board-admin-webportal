import z from "zod";

export const imageApiSchema = z.object({
  id: z.string(),
  url: z.string(),
  name: z.string(),
});

export const imageApiDataSchema = z.array(imageApiSchema);

export type ApiImage = z.infer<typeof imageApiSchema>;
