import { Card, CardContent } from "@/components/ui/card"

const trustees = [
  {
    name: "Mrs. M. Gnana Pushpam",
    role: "Author & Founder Trustee",
    qualification: "M.A., B.Ed.",
    location: "Madurai",
  },
  {
    name: "Mrs. R. Mary Esther",
    role: "Trustee",
    qualification: "M.A., B.Ed., D.C.A.",
    location: "Aruppukottai",
  },
  {
    name: "Mr. A. Royappan",
    role: "Trustee",
    qualification: "B.A.",
    location: "Aruppukottai",
  },
  {
    name: "Mrs. M. Hepsi Rani",
    role: "Trustee",
    qualification: "M.A., M.Ed.",
    location: "Aruppukottai",
  },
  {
    name: "Mr. S. David Livingstone",
    role: "Trustee",
    qualification: "B.A.",
    location: "Aruppukottai",
  },
]

export function TrusteesSection() {
  return (
    <section id="trustees" className="py-20 md:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Leadership</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Board of Trustees
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Our dedicated board of trustees brings together experienced educators and community leaders committed to the
            trust's mission of empowering through education.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustees.map((trustee, index) => (
            <Card key={index} className="bg-card border-border text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="font-serif text-2xl font-bold text-primary">
                    {trustee.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-lg text-foreground">{trustee.name}</h3>
                <p className="text-primary font-medium text-sm mt-1">{trustee.role}</p>
                <p className="text-muted-foreground text-sm mt-2">{trustee.qualification}</p>
                <p className="text-muted-foreground text-sm">{trustee.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
