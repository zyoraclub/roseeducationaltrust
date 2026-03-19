interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
}

export function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-secondary/50">
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {subtitle && <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">{subtitle}</p>}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground text-balance">{title}</h1>
        {description && (
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
