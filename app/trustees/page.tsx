import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MapPin } from "lucide-react"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Board of Trustees - Rose Educational Trust | Leadership Team",
  description: "Meet our dedicated board of trustees led by founder T.M. Daswin John Grace. Learn about the leadership guiding Rose Educational Trust's mission since 2010.",
  keywords: ["Rose Educational Trust trustees", "Daswin John Grace", "board members", "trust leadership", "charitable trust board"],
}

const trustees = [
  {
    name: "Diccot Jackson",
    role: "Trustee",
    image: "/images/team/diccot.png",
    bio: "A dedicated member committed to advancing the trust's educational mission and supporting community welfare initiatives.",
  },
  {
    name: "Sudha",
    role: "Trustee",
    image: "/images/team/sudha.png",
    bio: "An accomplished professional bringing valuable insights and dedication to the trust's charitable and educational programs.",
  },
]

const founderInfo = {
  name: "Daswin Joh Grace",
  role: "Founder & Managing Trustee",
  image: "/images/team/daswin.png",
  description:
    "Rose Educational Trust was established by Daswin Joh Grace in 2010 with a vision to transform lives through education. His dedication to creating educational opportunities for all, regardless of their background, laid the foundation for the trust's enduring mission. Under his leadership, the trust has grown to serve thousands of students and community members across Tamil Nadu.",
  quote: "Education is the most powerful weapon which you can use to change the world.",
}

export default function TrusteesPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <PageHeader
        subtitle="Leadership"
        title="Board of Trustees"
        description="Meet our dedicated board of trustees who bring together years of experience in education and community service to guide our mission."
      />

      <section className="py-20 md:py-28 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">Our Visionary</p>
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground">Founder & Managing Trustee</h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="overflow-hidden border-0 shadow-2xl">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-5 gap-0">
                  {/* Photo Section */}
                  <div className="md:col-span-2 relative">
                    <div className="aspect-square md:aspect-auto md:h-full bg-primary/5 relative overflow-hidden">
                      <Image
                        src={founderInfo.image || "/placeholder.svg"}
                        alt={founderInfo.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent md:bg-gradient-to-r" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 md:hidden">
                        <h3 className="font-sans text-2xl font-bold text-primary-foreground">{founderInfo.name}</h3>
                        <p className="text-primary-foreground/90 font-medium mt-1">{founderInfo.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center bg-background">
                    <div className="hidden md:block mb-6">
                      <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-2">
                        {founderInfo.role}
                      </p>
                      <h3 className="font-sans text-3xl font-bold text-foreground">{founderInfo.name}</h3>
                    </div>

                    <p className="text-muted-foreground leading-relaxed text-lg mb-8">{founderInfo.description}</p>

                    <blockquote className="border-l-4 border-primary pl-6 py-2">
                      <p className="text-foreground italic text-lg font-medium">"{founderInfo.quote}"</p>
                    </blockquote>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">Current Board</p>
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground">Our Trustees</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Dedicated individuals working together to realize the trust's vision of accessible education for all.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {trustees.map((trustee, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <CardContent className="p-0">
                  {/* Photo with overlay */}
                  <div className="relative aspect-square overflow-hidden bg-secondary">
                    <Image
                      src={trustee.image || "/placeholder.svg"}
                      alt={trustee.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />

                    {/* Name overlay on image */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-primary-foreground/80 font-medium text-sm tracking-wide uppercase mb-1">
                        {trustee.role}
                      </p>
                      <h3 className="font-sans text-2xl font-bold text-primary-foreground">{trustee.name}</h3>
                    </div>
                  </div>

                  {/* Bio section */}
                  <div className="p-6 bg-background">
                    <p className="text-muted-foreground leading-relaxed">{trustee.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Values Section */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              United by a Common Purpose
            </h2>
            <p className="text-primary-foreground/90 leading-relaxed text-lg mb-10">
              Our trustees bring together diverse expertise and a shared commitment to transforming lives through
              education. Together, they guide Rose Educational Trust in its mission to serve the underprivileged
              communities of Tamil Nadu.
            </p>
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20">
              <div>
                <p className="text-4xl font-bold text-primary-foreground mb-2">14+</p>
                <p className="text-primary-foreground/80 text-sm">Years of Service</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary-foreground mb-2">3</p>
                <p className="text-primary-foreground/80 text-sm">Board Members</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary-foreground mb-2">1</p>
                <p className="text-primary-foreground/80 text-sm">Shared Vision</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-6">
              Interested in Supporting Our Cause?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              We welcome individuals who share our passion for education and social welfare. If you're interested in
              contributing to our mission, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="mailto:contact@roseeducationaltrust.org"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <Mail className="w-5 h-5" />
                contact@roseeducationaltrust.org
              </a>
              <span className="hidden sm:block text-muted-foreground">|</span>
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                Aruppukottai, Tamil Nadu
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
