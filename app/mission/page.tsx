import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import {
  GraduationCap,
  Stethoscope,
  Award,
  Wrench,
  BookOpen,
  Heart,
  Building,
  Users,
  Globe,
  Lightbulb,
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Mission & Objectives - Rose Educational Trust | Educational Programs",
  description: "Discover Rose Educational Trust's comprehensive mission to provide education, scholarships, healthcare training, and community welfare services across Tamil Nadu.",
  keywords: ["educational mission", "scholarships Tamil Nadu", "charitable objectives", "community welfare", "healthcare training", "orphanages"],
}

const objectives = [
  {
    id: "education",
    icon: GraduationCap,
    title: "Educational Institutions",
    description:
      "Establish and run formal and non-formal educational institutions including nursery, primary, middle, and high schools, higher secondary schools, colleges, polytechnics, and teacher training institutes.",
    highlights: ["Schools & Colleges", "Polytechnic Institutes", "Teacher Training Centers"],
  },
  {
    id: "healthcare",
    icon: Stethoscope,
    title: "Medical & Healthcare Training",
    description:
      "Run medical training institutes, colleges of physiotherapy, pharmacy, para-medical sciences, and establish healthcare facilities including hospitals, clinics, and dispensaries.",
    highlights: ["Medical Colleges", "Physiotherapy Training", "Healthcare Facilities"],
  },
  {
    id: "scholarships",
    icon: Award,
    title: "Scholarships & Financial Aid",
    description:
      "Grant scholarships, stipends, prizes, and financial assistance to deserving students for pursuing higher education in India or abroad, regardless of their economic background.",
    highlights: ["Merit Scholarships", "Need-based Aid", "Study Abroad Support"],
  },
  {
    id: "technical",
    icon: Wrench,
    title: "Technical Education",
    description:
      "Promote technical and medical education, vocational training, handicrafts, and useful arts and crafts to empower individuals with practical skills.",
    highlights: ["Vocational Training", "Skills Development", "Handicrafts"],
  },
  {
    id: "libraries",
    icon: BookOpen,
    title: "Libraries & Learning Resources",
    description:
      "Establish libraries, reading rooms, lecture halls, and other facilities for the advancement of knowledge and lifelong learning.",
    highlights: ["Public Libraries", "Reading Rooms", "Learning Centers"],
  },
  {
    id: "welfare",
    icon: Heart,
    title: "Social Welfare",
    description:
      "Support orphanages, widow homes, and establishments for relief of the poor, aged, and destitute members of society.",
    highlights: ["Orphanages", "Widow Support", "Elder Care"],
  },
]

const additionalObjectives = [
  {
    icon: Building,
    title: "Infrastructure Development",
    description: "Construct and maintain buildings, hostels, and residential facilities for students and staff.",
  },
  {
    icon: Users,
    title: "Community Development",
    description: "Organize conferences, seminars, and workshops for the spread of knowledge and awareness.",
  },
  {
    icon: Globe,
    title: "Research & Publications",
    description: "Publish books, journals, and educational materials for the benefit of society.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Centers",
    description: "Establish centers for research, innovation, and development of new educational methodologies.",
  },
]

export default function MissionPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <PageHeader
        subtitle="Our Mission"
        title="Aims & Objectives"
        description="Our comprehensive approach to education and social welfare encompasses multiple initiatives designed to uplift communities and create lasting positive change."
      />

      {/* Main Objectives */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {objectives.map((objective, index) => (
              <div key={objective.id} id={objective.id} className="scroll-mt-24">
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid lg:grid-cols-3 gap-0">
                      <div className="bg-primary/5 p-8 flex flex-col justify-center">
                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                          <objective.icon className="w-7 h-7 text-primary" />
                        </div>
                        <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground">{objective.title}</h3>
                      </div>
                      <div className="lg:col-span-2 p-8">
                        <p className="text-muted-foreground leading-relaxed mb-6">{objective.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {objective.highlights.map((highlight, i) => (
                            <span key={i} className="px-3 py-1 bg-secondary text-sm text-foreground rounded-full">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Objectives */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Additional Initiatives</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Supporting Programs</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalObjectives.map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Our Commitment</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">Guiding Principles</h2>
            <div className="p-8 bg-card border border-border rounded-2xl">
              <p className="text-muted-foreground leading-relaxed text-lg italic">
                "All activities of the Trust are carried out without any profit motive, serving all individuals
                irrespective of caste, sub-caste, social, educational, or economic status. Our commitment is to the
                betterment of society through education and welfare."
              </p>
              <p className="mt-4 text-primary font-medium">— Rose Educational Trust</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
