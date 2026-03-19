import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - Rose Educational Trust | Get in Touch",
  description: "Contact Rose Educational Trust for donations, scholarships, or inquiries. Located in Aruppukottai, Tamil Nadu. Document No. 1646/2010.",
  keywords: ["contact Rose Educational Trust", "Aruppukottai address", "charitable trust contact", "donation inquiries", "scholarship applications"],
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}