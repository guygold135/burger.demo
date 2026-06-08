import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Philosophy } from "@/components/philosophy"
import { Menu } from "@/components/menu"
import { SocialProof } from "@/components/social-proof"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="bg-background text-foreground">
      <SiteNav />
      <Hero />
      <Philosophy />
      <Menu />
      <SocialProof />
      <SiteFooter />
    </main>
  )
}
