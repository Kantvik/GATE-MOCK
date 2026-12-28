import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ImportClient } from "@/components/ImportClient";

export default function ImportPaperPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <ImportClient />
      </main>
      <SiteFooter />
    </>
  );
}
