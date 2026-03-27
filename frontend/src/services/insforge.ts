import { createClient } from "@insforge/sdk";

const baseUrl = import.meta.env.VITE_INSFORGE_BASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY as string | undefined;

export const hasInsforgeConfig = Boolean(baseUrl);

export const insforge = hasInsforgeConfig
  ? createClient({
      baseUrl: baseUrl!,
      anonKey
    })
  : null;
