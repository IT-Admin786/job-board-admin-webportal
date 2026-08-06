import z from "zod";

export const apiVersionSchema = z.string().regex(/^v\d+$/);

export const urlSchema = z.url().max(2048);
