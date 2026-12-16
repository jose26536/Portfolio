import { cacheLife } from "next/cache";
import { profile } from "@/lib/data";

// Cached so the page can still be prerendered (Next.js Cache Components).
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  return (
    <footer className="border-border border-t py-8">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm sm:flex-row">
        <p>
          © {await getCurrentYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs">Built with Next.js, Tailwind CSS & Framer Motion</p>
      </div>
    </footer>
  );
}
