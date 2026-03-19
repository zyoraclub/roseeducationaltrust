import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Heart, Users, Building } from "lucide-react"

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

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">About Us</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Dedicated to Education, Social Welfare & Charitable Services
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Rose Educational Trust was founded in 2010 by Mr. T.M. Daswin John Grace with a vision to create
              educational opportunities for all. As a registered Public Charitable Trust under the Indian Trust Act of
              1882, we operate across India with our headquarters in Tamil Nadu.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our mission is to diffuse useful knowledge—cultural, scientific, technical, and social—to benefit all,
              irrespective of caste, sub-caste, social, educational, or economic status. All our activities are carried
              out without any profit motive.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
