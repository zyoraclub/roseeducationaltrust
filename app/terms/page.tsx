import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Use - Rose Educational Trust | Website Terms & Conditions",
  description: "Terms and conditions for using Rose Educational Trust website and services. Includes donation terms, user responsibilities, and legal information.",
  keywords: ["terms of use", "terms and conditions", "Rose Educational Trust terms", "donation terms", "website terms"],
}

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <PageHeader
        subtitle="Legal"
        title="Terms of Use"
        description="Terms and conditions for using our website and services."
      />

      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="bg-secondary/30 p-6 rounded-lg">
              <p className="text-muted-foreground text-sm">Effective Date: November 3, 2010 | Last Updated: {new Date().toLocaleDateString()}</p>
              <p className="mt-2 text-foreground">These Terms of Use ("Terms") govern your access to and use of the Rose Educational Trust website and services. By using our services, you agree to these Terms.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
              <div className="bg-card p-6 rounded-lg border">
                <p className="text-muted-foreground mb-4">By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.</p>
                <p className="text-muted-foreground">If you do not agree to these Terms, please do not use our website or services.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">2. About Rose Educational Trust</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Legal Status</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Public Charitable Trust</li>
                    <li>Document No. 1646/2010</li>
                    <li>Registered: November 3, 2010</li>
                    <li>PAN: AACTR2646B</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">To provide education, scholarships, and social welfare services without discrimination based on caste, religion, race, or social status.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Permitted Uses</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Allowed Activities</h3>
                    <ul className="text-muted-foreground text-sm mt-1 space-y-1">
                      <li>Browse and view website content for personal use</li>
                      <li>Make donations through our secure payment systems</li>
                      <li>Apply for scholarships and educational programs</li>
                      <li>Contact us for legitimate inquiries</li>
                      <li>Share our content for educational or charitable purposes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Prohibited Uses</h2>
              <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
                <p className="text-foreground mb-4">You may not use our website or services to:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Violate any applicable laws or regulations</li>
                    <li>• Transmit harmful or malicious code</li>
                    <li>• Attempt unauthorized access to our systems</li>
                    <li>• Interfere with website functionality</li>
                  </ul>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Impersonate our organization or staff</li>
                    <li>• Collect user information without consent</li>
                    <li>• Use content for commercial purposes without permission</li>
                    <li>• Submit false or misleading information</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Donations and Financial Transactions</h2>
              <div className="space-y-6">
                <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
                  <h3 className="font-semibold text-foreground mb-3">Donation Terms</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">General Conditions</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• All donations are voluntary</li>
                        <li>• Donations are generally non-refundable</li>
                        <li>• Minimum donation amount may apply</li>
                        <li>• We reserve the right to refuse donations</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Use of Funds</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Used exclusively for charitable purposes</li>
                        <li>• Allocated as per trust objectives</li>
                        <li>• Subject to regulatory compliance</li>
                        <li>• Transparent financial reporting</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-accent/5 p-6 rounded-lg border border-accent/20">
                  <h3 className="font-semibold text-foreground mb-3">Tax Benefits</h3>
                  <p className="text-muted-foreground text-sm mb-3">Donations may be eligible for tax deductions under Section 80G of the Income Tax Act, 1961.</p>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-foreground">12A Registration:</p>
                      <p className="text-muted-foreground">AACTR2646BE202221</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Issue Date:</p>
                      <p className="text-muted-foreground">May 24, 2022</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Intellectual Property Rights</h2>
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border">
                  <h3 className="font-semibold text-foreground mb-2">Our Content</h3>
                  <p className="text-muted-foreground text-sm">All website content, including text, images, logos, and design elements, is owned by Rose Educational Trust and protected by copyright laws.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <h3 className="font-semibold text-foreground mb-2">Limited License</h3>
                  <p className="text-muted-foreground text-sm">We grant you a limited, non-exclusive license to access and use our website for personal, non-commercial purposes.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">7. User-Generated Content</h2>
              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <p className="text-foreground mb-3">When you submit content (applications, testimonials, feedback), you grant us the right to use, modify, and display such content for our charitable purposes.</p>
                <p className="text-muted-foreground text-sm">You represent that your submissions are accurate, lawful, and do not infringe on third-party rights.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">8. Privacy and Data Protection</h2>
              <p className="text-muted-foreground mb-4">Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.</p>
              <div className="bg-card p-4 rounded-lg border">
                <p className="text-sm text-muted-foreground">By using our services, you consent to the collection, use, and disclosure of your information as described in our Privacy Policy.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">9. Disclaimers and Limitations</h2>
              <div className="space-y-4">
                <div className="bg-gray-50 p-6 rounded-lg border">
                  <h3 className="font-semibold text-foreground mb-3">Service Disclaimer</h3>
                  <p className="text-muted-foreground text-sm mb-3">Our website and services are provided "as is" without warranties of any kind, either express or implied.</p>
                  <p className="text-muted-foreground text-sm">We do not guarantee uninterrupted access, error-free operation, or that our services will meet your specific requirements.</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg border">
                  <h3 className="font-semibold text-foreground mb-3">Limitation of Liability</h3>
                  <p className="text-muted-foreground text-sm">To the maximum extent permitted by law, Rose Educational Trust shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">10. Indemnification</h2>
              <p className="text-muted-foreground">You agree to indemnify and hold harmless Rose Educational Trust from any claims, damages, or expenses arising from your violation of these Terms or misuse of our services.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">11. Termination</h2>
              <div className="bg-card p-6 rounded-lg border">
                <p className="text-muted-foreground mb-3">We reserve the right to terminate or suspend your access to our services at any time, without notice, for conduct that we believe violates these Terms or is harmful to our organization or other users.</p>
                <p className="text-muted-foreground text-sm">Upon termination, your right to use our services ceases immediately.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">12. Changes to Terms</h2>
              <p className="text-muted-foreground mb-4">We may modify these Terms at any time. Significant changes will be communicated through our website or direct notification.</p>
              <p className="text-muted-foreground text-sm">Continued use of our services after changes constitutes acceptance of the modified Terms.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">13. Governing Law and Jurisdiction</h2>
              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                <p className="text-foreground mb-3">These Terms are governed by the laws of India, specifically the Indian Trust Act, 1882, and other applicable Indian legislation.</p>
                <p className="text-muted-foreground text-sm">Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Tamil Nadu, India.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">14. Severability</h2>
              <p className="text-muted-foreground">If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.</p>
            </div>

            <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
              <h2 className="text-2xl font-bold text-foreground mb-4">15. Contact Information</h2>
              <div className="space-y-2 text-muted-foreground">
                <p><strong>Rose Educational Trust</strong></p>
                <p>Trustee: T. M. DASWIN JOHN GRACE</p>
                <p>100, Virudhunagar Main Road</p>
                <p>Aruppukottai, Tamil Nadu – 626101</p>
                <p>Document No. 1646/2010</p>
                <p className="mt-4 text-sm">For questions about these Terms, please contact us at the above address or through our website contact form.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}