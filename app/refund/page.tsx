import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Refund Policy - Rose Educational Trust | Donation Refund Terms",
  description: "Rose Educational Trust's refund policy for donations. Learn about exceptional circumstances and the refund process for charitable contributions.",
  keywords: ["refund policy", "donation refund", "Rose Educational Trust refund", "charitable donation refund", "refund terms"],
}

export default function RefundPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <PageHeader
        subtitle="Legal"
        title="Refund Policy"
        description="Our policy regarding donation refunds and cancellations."
      />

      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2>General Policy</h2>
            <p>As a charitable trust, donations made to Rose Educational Trust are generally non-refundable. All contributions are considered final once processed.</p>
            
            <h2>Exceptional Circumstances</h2>
            <p>Refunds may be considered in the following exceptional circumstances:</p>
            <ul>
              <li>Duplicate donations made in error</li>
              <li>Technical errors resulting in incorrect donation amounts</li>
              <li>Unauthorized transactions (subject to verification)</li>
              <li>Donations made by minors without parental consent</li>
            </ul>
            
            <h2>Refund Process</h2>
            <p>To request a refund under exceptional circumstances:</p>
            <ul>
              <li>Contact us within 7 days of the donation</li>
              <li>Provide transaction details and reason for refund</li>
              <li>Submit supporting documentation if required</li>
              <li>Allow 15-30 business days for processing</li>
            </ul>
            
            <h2>Tax Implications</h2>
            <p>If a refund is processed, any tax receipts issued will be cancelled and you may need to adjust your tax filings accordingly.</p>
            
            <h2>Contact for Refunds</h2>
            <p>For refund requests, contact us at our registered office: 100, Virudhunagar Main Road, Aruppukottai, Tamil Nadu – 626101</p>
            
            <h2>Final Decision</h2>
            <p>All refund decisions are at the sole discretion of Rose Educational Trust's board of trustees and are final.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}