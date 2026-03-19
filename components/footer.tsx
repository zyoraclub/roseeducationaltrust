import Link from "next/link"

const footerLinks = {
  quickLinks: [
    { href: "/about", label: "About Us" },
    { href: "/mission", label: "Our Mission" },
    { href: "/trustees", label: "Trustees" },
    { href: "/news", label: "News" },
    { href: "/events", label: "Events" },
    { href: "/contact", label: "Contact" },
  ],
  initiatives: [
    { href: "/mission#scholarships", label: "Scholarships" },
    { href: "/mission#education", label: "Education" },
    { href: "/mission#healthcare", label: "Healthcare" },
    { href: "/mission#welfare", label: "Community Welfare" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center">
                <span className="text-foreground font-bold text-xl">R</span>
              </div>
              <div>
                <p className="font-bold text-background text-lg">Rose Educational Trust</p>
                <p className="text-xs text-background/70">Empowering Through Education</p>
              </div>
            </Link>
            <p className="text-background/80 text-sm leading-relaxed max-w-md">
              A registered Public Charitable Trust dedicated to transforming lives through education, scholarships, and
              social welfare initiatives across India since 2010.
            </p>
            <div className="text-background/60 text-sm mt-4 space-y-1">
              <p>Document No. 1646/2010</p>
              <p>12A URN: AACTR2646BE202221</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Our Initiatives</h4>
            <ul className="space-y-3">
              {footerLinks.initiatives.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} Rose Educational Trust. All rights reserved.
            </p>
            <div className="flex gap-4 text-background/60 text-sm">
              <Link href="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-background transition-colors">Terms of Use</Link>
              <Link href="/refund" className="hover:text-background transition-colors">Refund Policy</Link>
            </div>
          </div>
          <p className="text-background/60 text-sm text-center">
            100, Virudhunagar Main Road, Aruppukottai, Tamil Nadu – 626101
          </p>
        </div>
      </div>
    </footer>
  )
}
