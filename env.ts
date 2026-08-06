// src/env.ts
import { createEnv } from "@t3-oss/env-nextjs"; // or core package

import { apiVersionSchema, urlSchema } from "./lib/schemas/env";

export const env = createEnv({
  /*
   * Serverside Environment variables, not available on the client.
   * Will throw if you access these variables on the client.
   */
  server: {
    API_URL: urlSchema,
    API_VER: apiVersionSchema,
  },
  /*
   * Environment variables available on the client (and server).
   *
   * 💡 You'll get type errors if these are not prefixed with NEXT_PUBLIC_.
   */
  client: {
    NEXT_PUBLIC_API_URL: urlSchema,
    NEXT_PUBLIC_API_VER: apiVersionSchema,
  },
  /*
   * Due to how Next.js bundles environment variables on Edge and Client,
   * we need to manually destructure them to make sure all are included in bundle.
   *
   * 💡 You'll get type errors if not all variables from `server` & `client` are included here.
   */
  runtimeEnv: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_API_VER: process.env.NEXT_PUBLIC_API_VER,
    API_URL: process.env.NEXT_PUBLIC_API_URL,
    API_VER: process.env.NEXT_PUBLIC_API_VER,
  },
});
