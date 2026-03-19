import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Rose Educational Trust | Data Protection",
  description: "Rose Educational Trust's privacy policy explaining how we collect, use, and protect your personal information in compliance with Indian data protection laws.",
  keywords: ["privacy policy", "data protection", "Rose Educational Trust privacy", "personal information", "charitable trust privacy"],
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <PageHeader
        subtitle="Legal"
        title="Privacy Policy"
        description="How we collect, use, and protect your personal information."
      />

      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="bg-secondary/30 p-6 rounded-lg">
              <p className="text-muted-foreground text-sm">Effective Date: November 3, 2010 | Last Updated: {new Date().toLocaleDateString()}</p>
              <p className="mt-2 text-foreground">Rose Educational Trust ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Personal Information</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>Full name and contact details (address, phone, email)</li>
                    <li>Date of birth and identification documents</li>
                    <li>Financial information for donation processing</li>
                    <li>Employment and income details (for scholarship applications)</li>
                    <li>Educational background and certificates</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Automatically Collected Information</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>IP address, browser type, and device information</li>
                    <li>Website usage patterns and preferences</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card p-4 rounded-lg border">
                  <h3 className="font-semibold text-foreground mb-2">Primary Uses</h3>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
                    <li>Process donations and issue tax receipts</li>
                    <li>Manage scholarship and aid applications</li>
                    <li>Provide educational and welfare services</li>
                    <li>Communicate about programs and impact</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <h3 className="font-semibold text-foreground mb-2">Secondary Uses</h3>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
                    <li>Improve our services and website</li>
                    <li>Conduct research and analysis</li>
                    <li>Comply with legal obligations</li>
                    <li>Prevent fraud and ensure security</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Information Sharing and Disclosure</h2>
              <div className="bg-accent/10 p-6 rounded-lg border border-accent/20">
                <p className="text-foreground mb-4">We do not sell, rent, or trade your personal information. We may share information only in these circumstances:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong>Service Providers:</strong> Trusted third parties who assist in operations (payment processors, IT services)</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or government request</li>
                  <li><strong>Safety:</strong> To protect rights, property, or safety of our organization or others</li>
                  <li><strong>Business Transfer:</strong> In case of merger, acquisition, or asset transfer</li>
                  <li><strong>Consent:</strong> When you explicitly authorize sharing</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Security</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Encryption</h3>
                  <p className="text-sm text-muted-foreground">All sensitive data is encrypted in transit and at rest</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Access Control</h3>
                  <p className="text-sm text-muted-foreground">Limited access on need-to-know basis</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-2">Regular Audits</h3>
                  <p className="text-sm text-muted-foreground">Periodic security assessments and updates</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Your Rights and Choices</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Access and Correction</h3>
                    <p className="text-muted-foreground text-sm">Request access to your personal information and correct inaccuracies</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Data Portability</h3>
                    <p className="text-muted-foreground text-sm">Receive your data in a structured, machine-readable format</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Deletion</h3>
                    <p className="text-muted-foreground text-sm">Request deletion of your personal information (subject to legal requirements)</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Communication Preferences</h3>
                    <p className="text-muted-foreground text-sm">Opt-out of marketing communications while maintaining service-related updates</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Data Retention</h2>
              <p className="text-muted-foreground mb-4">We retain personal information for as long as necessary to fulfill purposes outlined in this policy, including:</p>
              <div className="bg-card p-4 rounded-lg border">
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  <li>Donation records: 7 years (tax and audit requirements)</li>
                  <li>Scholarship records: Duration of program + 5 years</li>
                  <li>Website analytics: 2 years</li>
                  <li>Marketing communications: Until opt-out</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Children's Privacy</h2>
              <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                <p className="text-foreground">We do not knowingly collect personal information from children under 13 without parental consent. If you believe we have collected such information, please contact us immediately.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">8. International Data Transfers</h2>
              <p className="text-muted-foreground">Your information is primarily processed in India. If transferred internationally, we ensure adequate protection through appropriate safeguards.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">9. Changes to This Policy</h2>
              <p className="text-muted-foreground">We may update this Privacy Policy periodically. Significant changes will be communicated through our website or direct notification.</p>
            </div>

            <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
              <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact Information</h2>
              <div className="space-y-2 text-muted-foreground">
                <p><strong>Rose Educational Trust</strong></p>
                <p>100, Virudhunagar Main Road</p>
                <p>Aruppukottai, Tamil Nadu – 626101</p>
                <p>Document No. 1646/2010</p>
                <p>For privacy-related inquiries, please contact our Data Protection Officer at the above address.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}