import Image from "next/image"
import Link from "next/link"
import Icon from "./Icon"

const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Training", "/training"],
  ["Events", "/events"],
  ["Speakers", "/speakers"],
  ["Resources", "/resources"],
  ["Contact", "/contact"],
] as const

export function Header() {
  return (
    <>
      <div className="bg-[#071d2e] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs tracking-wide lg:px-8">
          <p>Workplace training & professional development across South Africa</p>
          <div className="hidden items-center gap-5 sm:flex">
            <span className="flex items-center gap-2"><Icon className="size-3.5 text-[#d6ba77]" name="mail" />info@elevatedge.co.za</span>
            <span className="flex items-center gap-2"><Icon className="size-3.5 text-[#d6ba77]" name="phone" />Contact number to be confirmed</span>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-[#102d3d]/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link className="flex items-center gap-3" href="/">
            <Image
              alt="Elevate Edge"
              className="h-14 w-14 object-contain"
              height={64}
              priority
              src="/images/elevate-edge-logo.png"
              width={64}
            />
            <span className="leading-none">
              <span className="block text-lg font-extrabold tracking-[0.12em] text-[#071d2e]">ELEVATE</span>
              <span className="block text-[10px] font-bold tracking-[0.34em] text-[#07979a]">EDGE</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {navigation.map(([label, href]) => (
              <Link className="text-sm font-semibold text-[#3c4d58] transition hover:text-[#07979a]" href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link className="btn-secondary !px-4 !py-2.5" href="/account">My account</Link>
            <Link className="btn-primary !px-5 !py-2.5" href="/events">Book now</Link>
          </div>
          <details className="group relative lg:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full bg-[#edf5f4] text-[#071d2e]">
              <Icon className="size-5" name="menu" />
              <span className="sr-only">Open navigation</span>
            </summary>
            <div className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-[#102d3d]/10 bg-white p-3 shadow-2xl">
              {navigation.map(([label, href]) => (
                <Link className="block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-[#edf5f4]" href={href} key={href}>{label}</Link>
              ))}
              <Link className="btn-primary mt-2 w-full" href="/events">Book now</Link>
            </div>
          </details>
        </div>
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#071d2e] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Link className="flex items-center gap-3" href="/">
            <Image alt="Elevate Edge" className="h-14 w-14 rounded-xl bg-white object-contain p-1" height={56} src="/images/elevate-edge-logo.png" width={56} />
            <span className="text-xl font-extrabold tracking-[0.12em]">ELEVATE EDGE</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            Empowering people and transforming workplaces through credible, practical and commercially relevant learning experiences.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-[#d6ba77]">Explore</p>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <Link href="/training">Training programmes</Link>
            <Link href="/events">Seminars & conventions</Link>
            <Link href="/speakers">Topics & speakers</Link>
            <Link href="/corporate-training">Corporate solutions</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow !text-[#d6ba77]">Company</p>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <Link href="/about">About us</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/contact">Contact us</Link>
            <Link href="/admin">Staff admin</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow !text-[#d6ba77]">Stay in the know</p>
          <p className="mt-5 text-sm leading-6 text-white/65">Receive new programme dates, events and workplace insights.</p>
          <form className="mt-5 flex overflow-hidden rounded-xl bg-white">
            <label className="sr-only" htmlFor="footer-email">Email address</label>
            <input className="min-w-0 flex-1 px-4 text-sm text-[#071d2e] outline-none" id="footer-email" placeholder="you@company.co.za" type="email" />
            <button className="bg-[#d6ba77] px-4 py-3 font-bold text-[#071d2e]" type="submit">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Elevate Edge. All rights reserved.</p>
          <div className="flex flex-wrap gap-5"><span>Privacy policy</span><span>Terms & conditions</span><span>Refund & cancellation policy</span></div>
        </div>
      </div>
    </footer>
  )
}

export function WhatsAppButton() {
  return (
    <a
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#07979a] text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#067f82]"
      href="https://wa.me/?text=Hello%20Elevate%20Edge.%20I%20would%20like%20to%20enquire%20about%20your%20training%20programmes%20and%20upcoming%20conventions."
      rel="noreferrer"
      target="_blank"
    >
      <Icon className="size-7" name="whatsapp" />
    </a>
  )
}

export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <section className="relative overflow-hidden bg-[#071d2e] text-white">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_75%_20%,#0db9b4_0,transparent_32%),linear-gradient(120deg,transparent_55%,#d6ba7722_55%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <p className="eyebrow !text-[#d6ba77]">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">{copy}</p>
      </div>
    </section>
  )
}
