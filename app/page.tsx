import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Heart,
  Users,
  Building,
  ArrowRight,
  GraduationCap,
  Stethoscope,
  HandHeart,
  Quote,
  MapPin,
  Calendar,
  CheckCircle2,
} from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: BookOpen,
    title: "Quality Education",
    description: "Establishing and running schools, colleges, and technical institutions for holistic learning.",
  },
  {
    icon: Heart,
    title: "Scholarships & Aid",
    description: "Providing financial assistance to deserving students to pursue their educational dreams.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Running orphanages, widow homes, and support systems for the underprivileged.",
  },
  {
    icon: Building,
    title: "Healthcare Initiatives",
    description: "Establishing medical training institutes and healthcare facilities for communities.",
  },
]

const programs = [
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    description: "Establishing schools, colleges, and universities to provide quality education at all levels.",
    stats: "Schools & Colleges",
  },
  {
    icon: Heart,
    title: "Scholarship Programs",
    description: "Financial aid for meritorious and economically disadvantaged students pursuing higher education.",
    stats: "Annual Scholarships",
  },
  {
    icon: Stethoscope,
    title: "Medical Training",
    description: "Running nursing schools, medical training centers, and paramedical institutes.",
    stats: "Healthcare Training",
  },
  {
    icon: MapPin,
    title: "Orphanages & Homes",
    description: "Providing shelter, care, and education to orphans, widows, and the destitute.",
    stats: "Welfare Homes",
  },
  {
    icon: BookOpen,
    title: "Technical Education",
    description: "Industrial training institutes and vocational centers for skill development.",
    stats: "Skill Programs",
  },
  {
    icon: HandHeart,
    title: "Community Welfare",
    description: "Supporting the poor, downtrodden, and those affected by natural calamities.",
    stats: "Relief Programs",
  },
]

const timeline = [
  { year: "2010", event: "Rose Educational Trust established in Aruppukottai, Tamil Nadu" },
  { year: "2014", event: "Supplementary deed expanding trust's operational scope" },
  { year: "2021", event: "Trust restructured with new board of trustees" },
  { year: "Present", event: "Continuing our mission across India" },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />

      {/* Brief About Section */}
      <section className="py-20 md:py-32 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">About Us</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Dedicated to Education & Social Welfare
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Rose Educational Trust was founded in 2010 with a vision to create educational opportunities for all. As
                a registered Public Charitable Trust, we operate across India with our headquarters in Tamil Nadu.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our trust is committed to providing education and support without discrimination based on caste,
                religion, race, or social status. We believe that education is the most powerful tool for transforming
                lives and building a better society.
              </p>
              <Button asChild className="mt-8 group">
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Our Programs</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Comprehensive Initiatives for Community Development
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We run multiple programs aimed at uplifting society through education, healthcare, and welfare services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all group">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <program.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl text-foreground mb-3">{program.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{program.description}</p>
                  <p className="text-sm font-medium text-primary">{program.stats}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="group bg-transparent">
              <Link href="/mission">
                View All Objectives
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Our Journey</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                A Legacy of Service Since 2010
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                From our humble beginnings in Aruppukottai to serving communities across India, our journey has been
                driven by the vision to make quality education accessible to all.
              </p>

              <div className="mt-10 space-y-6">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary-foreground" />
                      </div>
                      {index < timeline.length - 1 && <div className="w-0.5 h-full bg-primary/20 mt-2" />}
                    </div>
                    <div className="pb-6">
                      <p className="font-bold text-primary text-lg">{item.year}</p>
                      <p className="text-muted-foreground mt-1">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="/indian-students-group-photo-school-education.jpg"
                alt="Students at Rose Educational Trust"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Headquarters</p>
                    <p className="text-sm text-muted-foreground">Aruppukottai, Tamil Nadu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Our Values</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Guided by Principles of Service
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Inclusivity", description: "Education for all regardless of caste, creed, or economic status" },
              { title: "Excellence", description: "Commitment to providing quality education and services" },
              { title: "Compassion", description: "Serving the poor, orphans, widows, and the downtrodden" },
              { title: "Integrity", description: "Transparent and accountable in all our operations" },
            ].map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote className="w-16 h-16 text-primary-foreground/30 mx-auto mb-8" />
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-medium text-primary-foreground leading-relaxed text-balance">
            "Education is the most powerful weapon which you can use to change the world. We are committed to providing
            this weapon to every deserving student."
          </blockquote>
          <div className="mt-8">
            <p className="font-semibold text-primary-foreground text-lg">Rose Educational Trust</p>
            <p className="text-primary-foreground/80">Serving since 2010</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-secondary to-secondary/50 rounded-3xl p-8 md:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                  Join Us in Making a Difference
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Your support helps us provide education and opportunities to those who need it most. Together, we can
                  transform lives and build a better future for our communities.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Fund scholarships for deserving students",
                    "Support orphanages and welfare homes",
                    "Help establish educational institutions",
                    "Contribute to healthcare initiatives",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
                <Button size="lg" asChild className="text-base">
                  <Link href="/donate">Donate Now</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                  <Link href="/contact">Get Involved</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild className="text-base">
                  <Link href="/trustees">Meet Our Trustees</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
