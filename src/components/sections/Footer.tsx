import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="ClutchScale Home">
              <img
                src="/brand/lockup-heat.svg"
                alt="ClutchScale"
                className="h-9 w-auto"
                width={152}
                height={36}
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-lilacMist">
              We come in clutch. Flagship 3D web experiences, custom full-stack apps, 24/7 AI voice agents, and automated revenue pipelines built under one roof for ambitious North American brands.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-plumMuted">
              West Vancouver, BC · Serving Canada &amp; the United States
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-heatOrangeLight">Capabilities</h3>
              <ul className="mt-3 space-y-2 text-sm text-lilacMist">
                <li><Link href="/#services" className="transition-colors hover:text-porcelainText">3D Flagship Sites</Link></li>
                <li><Link href="/#services" className="transition-colors hover:text-porcelainText">Web Apps &amp; Backends</Link></li>
                <li><Link href="/#services" className="transition-colors hover:text-porcelainText">AI Automation</Link></li>
                <li><Link href="/#services" className="transition-colors hover:text-porcelainText">ClutchVoice AI</Link></li>
                <li><Link href="/#services" className="transition-colors hover:text-porcelainText">Revenue CRM</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-heatMagentaLight">Studio</h3>
              <ul className="mt-3 space-y-2 text-sm text-lilacMist">
                <li><Link href="/#how-it-works" className="transition-colors hover:text-porcelainText">How It Works</Link></li>
                <li><Link href="/#work" className="transition-colors hover:text-porcelainText">Portfolio</Link></li>
                <li><Link href="/cinematic-hub" className="transition-colors hover:text-porcelainText">Cinematic Hub</Link></li>
                <li><Link href="/#packages" className="transition-colors hover:text-porcelainText">Packages</Link></li>
                <li><Link href="/#about" className="transition-colors hover:text-porcelainText">About</Link></li>
                <li><Link href="/#contact" className="transition-colors hover:text-porcelainText">Book a Build</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-heatVioletLight">Legal &amp; Corporate</h3>
              <ul className="mt-3 space-y-2 text-sm text-lilacMist">
                <li><Link href="/company" className="transition-colors hover:text-porcelainText">Company Verification</Link></li>
                <li><Link href="/privacy" className="transition-colors hover:text-porcelainText">Privacy &amp; SMS Policy</Link></li>
                <li><Link href="/terms" className="transition-colors hover:text-porcelainText">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-plumMuted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-lilacMist">
            ClutchScale is a trade name of 1532516 B.C. LTD. · Suite 200 – 100 Park Royal South, West Vancouver, BC V7T 1A2
          </p>
          <p className="font-mono text-[11px]">
            © {new Date().getFullYear()} 1532516 B.C. LTD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
