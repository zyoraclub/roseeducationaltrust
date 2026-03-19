import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, GraduationCap, BookOpen, Users, CheckCircle } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Donate Now - Rose Educational Trust | Support Education & Welfare",
  description: "Make a donation to Rose Educational Trust and support education, scholarships, and community welfare in Tamil Nadu. Tax benefits under Section 80G available.",
  keywords: ["donate Rose Educational Trust", "charity donation", "education donation", "tax benefits 80G", "scholarship funding", "Tamil Nadu charity"],
}

const impactAreas = [
  {
    icon: GraduationCap,
    title: "Sponsor a Student",
    description: "Help a deserving student complete their education by sponsoring their tuition and study materials.",
    amount: "₹5,000 / year",
  },
  {
    icon: BookOpen,
    title: "Support Libraries",
    description: "Contribute to our library initiatives and help us provide books and learning resources.",
    amount: "₹2,500 / year",
  },
  {
    icon: Users,
    title: "Community Programs",
    description: "Support our community welfare programs including orphanages and widow homes.",
    amount: "₹10,000 / year",
  },
  {
    icon: Heart,
    title: "General Donation",
    description: "Make a general contribution to support all our initiatives and programs.",
    amount: "Any Amount",
  },
]

const benefits = [
  "100% of donations go directly to programs",
  "Tax benefits under Section 80G",
  "Regular updates on your impact",
  "Transparent financial reporting",
  "Certificate of donation provided",
]

export default function DonatePage() {
  return (
    <main className="min-h-screen">
      <Header />

      <PageHeader
        subtitle="Support Our Mission"
        title="Make a Donation"
        description="Your generosity helps us provide education and support to those who need it most. Every contribution makes a difference."
      />

      {/* Impact Areas */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Ways to Give</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Choose Your Impact</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactAreas.map((area, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <area.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{area.description}</p>
                  <p className="text-primary font-bold">{area.amount}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Info */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Why Donate</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Your Support Makes a Difference
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Rose Educational Trust is a registered charitable organization committed to transparency and
                accountability. Every rupee you donate goes directly towards our educational and welfare programs.
              </p>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card>
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-6">How to Donate</h3>
                <div className="space-y-6">
                  <div className="p-4 bg-secondary rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Bank Transfer</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        <span className="font-medium">Account Name:</span> Rose Educational Trust
                      </p>
                      <p>
                        <span className="font-medium">Account No:</span> 51090901018857
                      </p>
                      <p>
                        <span className="font-medium">IFSC Code:</span> CIUB0000374
                      </p>
                      <p>
                        <span className="font-medium">Bank:</span> City Union Bank
                      </p>
                      <p>
                        <span className="font-medium">Branch:</span> Aruppukottai
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-secondary rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">By Cheque/DD</h4>
                    <p className="text-sm text-muted-foreground">
                      Cheques/DDs should be drawn in favor of "Rose Educational Trust" and sent to our registered office
                      address.
                    </p>
                  </div>

                  <div className="p-4 bg-secondary rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">In Person</h4>
                    <p className="text-sm text-muted-foreground">
                      Visit our office at 100, Virudhunagar Main Road, Aruppukotai Bazaar S.o, Virudhunagar, Tamil Nadu
                      - 626101 to make a donation in person.
                    </p>
                  </div>
                </div>

                <Button asChild className="w-full mt-6" size="lg">
                  <Link href="/contact">Contact Us to Donate</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tax Benefits */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Tax Benefits</h2>
            <p className="text-muted-foreground leading-relaxed">
              As a registered charitable trust, donations to Rose Educational Trust may be eligible for tax deductions
              under Section 80G of the Income Tax Act. We provide official receipts for all donations. Please consult
              your tax advisor for specific benefits applicable to you.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">Registration No: Document No. 1646/2010</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
