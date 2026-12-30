import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Film } from "lucide-react";
import { PortfolioGallery } from "@/components/sections/PortfolioGallery";
import { ADDITIONAL_CINEMATIC_DEMOS } from "@/data/cinematicHub";

export const metadata: Metadata = {
  title: "Cinematic Hub",
  description:
    "Explore ClutchScale's live cinematic websites: scroll-driven films, interactive 3D showrooms, venue tours and client-ready booking experiences.",
  alternates: { canonical: "/cinematic-hub" },
};

export default function CinematicHubPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff7ef_0%,#fffdfb_48%,#f6efff_100%)] text-inkText">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4DCEB] bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-heatMagentaDark">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            ClutchScale
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Cinematic{" "}
            <span className="text-clutch-heat-light font-serif font-normal italic">Hub.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-inkBody sm:text-lg">
            Every live cinematic website in one place. Scroll through the films, explore the 3D spaces and try the booking experiences for yourself.
          </p>
          <Link
            href="/#contact"
            className="btn-clutch-heat mt-7 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Build one for your brand
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-label="Live cinematic websites" className="bg-porcelain pb-20 text-inkText">
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <PortfolioGallery contactHref="/#contact" />

          <h2 className="mt-16 font-display text-2xl font-bold tracking-tight text-inkText sm:text-3xl">
            More cinematic experiences
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {ADDITIONAL_CINEMATIC_DEMOS.map((d) => (
              <article key={d.slug} className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DFEB] bg-white">
                <div className="aspect-[16/10] overflow-hidden bg-pearl">
                  <img
                    src={"https://signature-3d-web-production.up.railway.app" + d.poster}
                    alt={d.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-heatMagentaDark">{d.industry}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-inkText">{d.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-inkBody">{d.desc}</p>
                  <a
                    href={"https://signature-3d-web-production.up.railway.app/cinematic/" + d.slug}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Launch live site: " + d.name + " (opens in a new tab)"}
                    className="btn-clutch-heat mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full px-4 py-2.5 text-[13px] font-semibold"
                  >
                    Launch Live Site
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 border-t border-[#E6DFEB] pt-8">
            <a
              href="https://signature-3d-web-production.up.railway.app/cinematic/pro-suite"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-heatMagentaDark hover:underline"
            >
              Explore interactive features and tools
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
