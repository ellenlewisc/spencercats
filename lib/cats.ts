import { DEFAULT_PAGE_SIZE } from "./storage";
import { catsTable, toCatImage } from "./supabase-server";
import type { CatPage } from "./types";

export async function listCats(limit = DEFAULT_PAGE_SIZE, before: string | null = null): Promise<CatPage> {
  let query = catsTable().select("key, caption, uploaded_at").order("uploaded_at", { ascending: false }).limit(limit);
  if (before) query = query.lt("uploaded_at", before);

  const { data, error } = await query;
  if (error) throw new Error(`List cats failed: ${error.message}`);

  const cats = data.map(toCatImage);
  return { cats, nextCursor: cats.length === limit ? (cats.at(-1)?.uploadedAt ?? null) : null };
}
