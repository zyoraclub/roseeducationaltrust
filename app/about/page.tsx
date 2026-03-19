import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, FileText } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - Rose Educational Trust | Our Story & Mission",
  description: "Learn about Rose Educational Trust's journey since 2010. A registered Public Charitable Trust (Document No. 1646/2010) providing education and welfare services in Tamil Nadu.",
  keywords: ["Rose Educational Trust history", "charitable trust Tamil Nadu", "education mission", "T.M. Daswin John Grace", "Aruppukottai"],
}

const timeline = [
  {
    year: "2010",
    title: "Trust Established",
    description:
      "Rose Educational Trust was founded by Mr. T.M. Daswin John Grace with a vision to transform lives through education.",
  },
  {
    year: "2014",
    title: "Supplementary Deed",
    description: "Expanded our objectives and restructured the board of trustees to better serve our mission.",
  },
  {
    year: "2021",
    title: "Leadership Update",
    description: "New trustees joined the board, bringing fresh perspectives and enhanced capabilities.",
  },
  {
    year: "Present",
    title: "Continuing Our Mission",
    description: "Serving communities across Tamil Nadu with education, scholarships, and welfare programs.",
  },
]

const legalInfo = [
  { label: "Legal Name", value: "ROSE EDUCATIONAL TRUST" },
  { label: "Entity Type", value: "Public Charitable Trust" },
  { label: "Registration No.", value: "Document No. 1646/2010" },
  { label: "Date of Registration", value: "03/11/2010" },
  { label: "PAN Number", value: "AACTR2646B" },
  { label: "12A URN", value: "AACTR2646BE202221" },
  { label: "Registered Office", value: "100, Virudhunagar Main Road, Aruppukottai, Tamil Nadu – 626101" },
  { label: "Trustee", value: "T. M. DASWIN JOHN GRACE" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <PageHeader
        subtitle="About Us"
        title="Our Story"
        description="Learn about our journey, mission, and the values that drive us to make a difference in the lives of thousands."
      />

      {/* Mission & Vision */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="p-8 md:p-10 bg-primary/5 rounded-2xl border border-primary/10">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To diffuse useful knowledge—cultural, scientific, technical, and social—to benefit all, irrespective of
                caste, sub-caste, social, educational, or economic status. We carry out all our activities without any
                profit motive, focusing solely on the upliftment of society.
              </p>
            </div>
            <div className="p-8 md:p-10 bg-accent/5 rounded-2xl border border-accent/10">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To create a society where every individual has access to quality education and the opportunity to
                realize their full potential. We envision a future where economic background does not determine one's
                access to knowledge and growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Our Journey</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">History & Milestones</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((item, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-primary font-bold">{item.year}</span>
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Information */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Legal Status</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Registered Trust Information
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Rose Educational Trust is a duly registered Public Charitable Trust under the Indian Trust Act, 1882. We
                operate with complete transparency and are committed to using all donations and resources exclusively
                for our stated charitable objectives.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-primary" />
                <h3 className="font-serif font-semibold text-lg text-foreground">Trust Details</h3>
              </div>
              <div className="space-y-4">
                {legalInfo.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-start gap-4 py-3 border-b border-border last:border-0"
                  >
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <span className="text-sm font-medium text-foreground text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
