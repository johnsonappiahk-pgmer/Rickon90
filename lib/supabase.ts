import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return createMockClient();
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) =>
          cookieStore.set(name, value, options)
        );
      },
    },
  });
}

function createMockClient() {
  const handler = {
    get(_target: unknown, prop: string) {
      if (prop === "then") return undefined;
      return (..._args: unknown[]) =>
        Promise.resolve({ data: null, error: null, count: 0 });
    },
  };
  return new Proxy({}, handler) as ReturnType<typeof createServerClient>;
}
