import Image from "next/image"
import Link from "next/link"
import Icon from "@/components/Icon"
import { formatEventDate, getEvents, mediaUrl } from "@/lib/site-content"

export const dynamic = "force-static"

const services = [
  {
    number: "01",
    title: "Workplace Training",
    copy: "Practical, role-relevant programmes designed to improve capability, conduct and performance.",
  },
  {
    number: "02",
    title: "Seminars & Conventions",
    copy: "High-value professional gatherings that bring current insight and exceptional people together.",
  },
  {
    number: "03",
    title: "Expert Facilitators",
    copy: "Credible specialists who translate complex workplace topics into clear, actionable learning.",
  },
  {
    number: "04",
    title: "Leadership Development",
    copy: "Focused development journeys for emerging, established and executive leaders.",
  },
]

const reasons = [
  ["Experienced facilitators", "Learn from practitioners with deep sector and workplace expertise."],
  ["Industry-relevant content", "Programmes respond to the realities facing South African organisations."],
  ["Practical learning", "Participants leave with frameworks, tools and actions they can apply immediately."],
  ["Professional networking", "Meet peers, specialists and decision-makers from across the country."],
  ["Tailored solutions", "Content can be shaped around your organisation, people and performance goals."],
  ["Meaningful outcomes", "Every engagement is designed to create visible value beyond the training room."],
]

export default async function HomePage() {
  const events = await getEvents(2)
  const featured = events[0]

  return (
    <main>
      <section className="relative min-h-[760px] overflow-hidden bg-[#071d2e] text-white">
        <Image
          alt="Corporate leaders attending an Elevate Edge convention"
          className="object-cover object-[65%_center]"
          fill
          priority
          sizes="100vw"
          src="/images/elevate-hero.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,29,46,.98)_0%,rgba(7,29,46,.82)_42%,rgba(7,29,46,.18)_78%,rgba(7,29,46,.45)_100%)]" />
        <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-center px-5 py-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold backdrop-blur">
              <Icon className="size-4 text-[#d6ba77]" name="spark" />
              Learning that moves people and business forward
            </div>
            <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-0.055em] sm:text-6xl lg:text-[5.2rem]">
              Empowering people.<br />
              <span className="text-[#d6ba77]">Transforming workplaces.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
              Unlock potential through professional training, industry expertise and transformative learning experiences built for the modern workplace.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary !bg-white !text-[#071d2e] hover:!bg-[#d6ba77]" href="/training">
                Explore our training <Icon className="size-4" name="arrow" />
              </Link>
              <Link className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/10" href="/events">
                Upcoming events <Icon className="size-4" name="calendar" />
              </Link>
            </div>
            <div className="mt-14 grid max-w-2xl grid-cols-3 gap-5 border-t border-white/15 pt-7">
              <div><strong className="block text-2xl text-[#d6ba77]">11+</strong><span className="text-xs text-white/55">Training areas</span></div>
              <div><strong className="block text-2xl text-[#d6ba77]">SA-wide</strong><span className="text-xs text-white/55">Delivery reach</span></div>
              <div><strong className="block text-2xl text-[#d6ba77]">Hybrid</strong><span className="text-xs text-white/55">Learning options</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7f6] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="section-title mt-4">Capability for the moments that matter.</h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#60717c]">
              Elevate Edge combines workplace insight, expert facilitation and exceptional event experiences to help organisations build better leaders, stronger teams and healthier workplaces.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article className="group min-h-80 rounded-[1.5rem] border border-[#102d3d]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:bg-[#071d2e] hover:text-white hover:shadow-xl" key={service.title}>
                <span className="text-xs font-extrabold tracking-[0.2em] text-[#07979a]">{service.number}</span>
                <div className="mt-20">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#60717c] transition group-hover:text-white/65">{service.copy}</p>
                  <Link className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#07979a]" href="/training">Learn more <Icon className="size-4" name="arrow" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="eyebrow">Next on the calendar</p><h2 className="section-title mt-4">Featured event</h2></div>
            <Link className="btn-secondary" href="/events">View all events <Icon className="size-4" name="arrow" /></Link>
          </div>
          {featured ? (
            <article className="mt-12 grid overflow-hidden rounded-[2rem] bg-[#071d2e] text-white shadow-2xl lg:grid-cols-[1.05fr_.95fr]">
              <div className="relative min-h-[380px] lg:min-h-[560px]">
                <Image
                  alt={featured.title}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  src={mediaUrl(featured.image, "/images/elevate-hero.png")}
                />
                <div className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[.15em] text-[#071d2e]">{featured.eventType}</div>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                <p className="eyebrow !text-[#d6ba77]">Upcoming</p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{featured.title}</h3>
                <p className="mt-5 leading-7 text-white/65">{featured.summary}</p>
                <div className="mt-8 grid gap-4 text-sm text-white/75 sm:grid-cols-2">
                  <span className="flex gap-3"><Icon className="size-5 text-[#d6ba77]" name="calendar" />{formatEventDate(featured.startDate)}</span>
                  <span className="flex gap-3"><Icon className="size-5 text-[#d6ba77]" name="location" />{featured.venue}</span>
                </div>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-8">
                  <div><span className="block text-xs text-white/45">Tickets from</span><strong className="text-2xl text-[#d6ba77]">R {Math.min(...featured.tickets.map((ticket) => ticket.price)).toLocaleString("en-ZA")}</strong></div>
                  <Link className="btn-primary !bg-white !text-[#071d2e]" href={`/events/${featured.slug}`}>View event <Icon className="size-4" name="arrow" /></Link>
                </div>
              </div>
            </article>
          ) : (
            <div className="panel mt-12 p-12 text-center">
              <h3 className="text-2xl font-bold">New event dates are being finalised</h3>
              <p className="mt-3 text-[#60717c]">Contact our team for private workshops or join the newsletter for updates.</p>
            </div>
          )}
        </div>
      </section>

      <section className="overflow-hidden bg-[#edf5f4] py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem]">
            <Image alt="Leadership workshop facilitated by Elevate Edge" className="object-cover" fill sizes="(max-width: 1024px) 100vw, 45vw" src="/images/leadership-workshop.png" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-6 backdrop-blur">
              <p className="text-3xl font-semibold tracking-[-.04em] text-[#071d2e]">Built for real workplaces.</p>
              <p className="mt-2 text-sm text-[#60717c]">Practical. Relevant. Human.</p>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="eyebrow">Why Elevate Edge</p>
            <h2 className="section-title mt-4">Learning experiences with lasting value.</h2>
            <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {reasons.map(([title, copy]) => (
                <div className="border-t border-[#102d3d]/15 pt-5" key={title}>
                  <h3 className="flex items-center gap-2 font-extrabold text-[#071d2e]"><span className="flex size-6 items-center justify-center rounded-full bg-[#07979a] text-white"><Icon className="size-3.5" name="check" /></span>{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#60717c]">{copy}</p>
                </div>
              ))}
            </div>
            <Link className="btn-primary mt-10 self-start" href="/corporate-training">Discuss a tailored solution <Icon className="size-4" name="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#071d2e] py-24 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
          <p className="eyebrow !text-[#d6ba77]">Client perspective</p>
          <blockquote className="mt-8 text-3xl font-medium leading-snug tracking-[-0.035em] sm:text-4xl">
            “Elevate Edge created a learning environment where difficult workplace conversations became constructive, practical and genuinely energising.”
          </blockquote>
          <p className="mt-7 text-sm font-bold text-white/60">Sample testimonial — client details to be confirmed</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="rounded-[2rem] bg-[#d6ba77] px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-16">
            <div><p className="eyebrow !text-[#071d2e]">Ready to build capability?</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#071d2e] sm:text-4xl">Let’s shape your next learning experience.</h2></div>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-0">
              <Link className="btn-primary !bg-[#071d2e]" href="/contact">Talk to our team</Link>
              <Link className="btn-secondary !border-[#071d2e]/30" href="/events">Browse events</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
