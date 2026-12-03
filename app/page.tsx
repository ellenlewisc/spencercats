import { listCats } from "@/lib/cats";
import type { CatPage } from "@/lib/types";
import { CatScrapbook } from "./components/cat-scrapbook";

// Uploads, caption edits and deletes call revalidatePath("/"), so this is only a fallback refresh.
export const revalidate = 3600;

export default async function HomePage() {
  let initialPage: CatPage | null = null;
  try {
    initialPage = await listCats();
  } catch (error) {
    console.error("Server render of the first page failed; the browser will load it instead:", error);
  }
  return <CatScrapbook initialPage={initialPage} />;
}
