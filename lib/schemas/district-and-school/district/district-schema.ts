import z from "zod";

export const districtApiSchema = z.object({
  districtId: z.string(),
  name: z.string(),
});

export const districtApiDataSchema = z.array(districtApiSchema);

export type District = z.infer<typeof districtApiSchema>;
export type DistrictData = District[];
