import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/children-studying-in-classroom-india-education.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="flex flex-col items-start max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-primary">Registered Public Charitable Trust</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
            Empowering Lives Through <span className="text-primary">Education</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Since 2010, Rose Educational Trust has been transforming lives by providing quality education, scholarships,
            and comprehensive support to students regardless of their caste, social status, or economic background
            across Tamil Nadu and India.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="group text-base">
              <Link href="/donate">
                Support Our Cause
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base bg-background/80 backdrop-blur-sm">
              <Link href="/about">
                <Play className="mr-2 w-4 h-4" />
                Our Story
              </Link>
            </Button>
          </div>

          <div className="mt-16 w-full grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 border-t border-border pt-8">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">15+</p>
              <p className="text-sm text-muted-foreground mt-1">Years of Service</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">1000+</p>
              <p className="text-sm text-muted-foreground mt-1">Students Supported</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">50+</p>
              <p className="text-sm text-muted-foreground mt-1">Scholarships Awarded</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-primary">5</p>
              <p className="text-sm text-muted-foreground mt-1">Active Trustees</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
