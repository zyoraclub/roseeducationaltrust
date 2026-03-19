import { CheckCircle } from "lucide-react"

const objectives = [
  {
    title: "Educational Institutions",
    description:
      "Establish and run formal/non-formal educational institutions including schools, colleges, polytechnics, and teacher training institutes.",
  },
  {
    title: "Medical & Healthcare Training",
    description:
      "Run medical training institutes, colleges of physiotherapy, pharmacy, para-medical sciences, and healthcare facilities.",
  },
  {
    title: "Scholarships & Financial Aid",
    description:
      "Grant scholarships, stipends, prizes, and financial assistance to students for pursuing higher education in India or abroad.",
  },
  {
    title: "Technical Education",
    description:
      "Promote technical and medical education, vocational training, handicrafts, and useful arts and crafts.",
  },
  {
    title: "Libraries & Learning Resources",
    description:
      "Establish libraries, reading rooms, lecture halls, and other facilities for advancement of knowledge.",
  },
  {
    title: "Social Welfare",
    description: "Support orphanages, widow homes, and establishments for relief of the poor, elderly, and destitute.",
  },
]

export function ObjectivesSection() {
  return (
    <section id="objectives" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Our Mission</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Aims & Objectives
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Our comprehensive approach to education and social welfare encompasses multiple initiatives designed to
            uplift communities and create lasting positive change.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {objectives.map((objective, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-border bg-card hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{objective.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{objective.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
