import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#040607]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src="/brand/lockup-dark.svg"
                alt="ClutchScale"
                className="h-9 w-auto"
                width={152}
                height={36}
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
              Engineered to lock in scale. Flagship 3D websites, full-stack web apps, AI voice agents, and HighLevel CRM revenue systems for North American businesses.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B1012] px-3 py-1 font-mono text-[11px] text-mist">
              <span className="h-1.5 w-1.5 rounded-full bg-limeSignal" />
              West Vancouver, BC · Serving Canada &amp; USA
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-limeSignal">Capabilities</h3>
              <ul className="mt-3 space-y-2 text-sm text-mist">
                <li><Link href="/#services" className="hover:text-chalk">3D Flagship Websites</Link></li>
                <li><Link href="/#services" className="hover:text-chalk">Web Apps &amp; Backends</Link></li>
                <li><Link href="/#services" className="hover:text-chalk">AI Automation</Link></li>
                <li><Link href="/#services" className="hover:text-chalk">AI Voice Agents</Link></li>
                <li><Link href="/#services" className="hover:text-chalk">HighLevel CRM</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-limeSignal">Studio</h3>
              <ul className="mt-3 space-y-2 text-sm text-mist">
                <li><Link href="/#how-it-works" className="hover:text-chalk">How It Works</Link></li>
                <li><Link href="/#work" className="hover:text-chalk">Portfolio</Link></li>
                <li><Link href="/#packages" className="hover:text-chalk">Packages</Link></li>
                <li><Link href="/#about" className="hover:text-chalk">About</Link></li>
                <li><Link href="/#contact" className="hover:text-chalk">Book a Build</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-limeSignal">Legal &amp; Corporate</h3>
              <ul className="mt-3 space-y-2 text-sm text-mist">
                <li><Link href="/company" className="hover:text-chalk">Company Verification</Link></li>
                <li><Link href="/privacy" className="hover:text-chalk">Privacy &amp; SMS Policy</Link></li>
                <li><Link href="/terms" className="hover:text-chalk">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium text-mist">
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
