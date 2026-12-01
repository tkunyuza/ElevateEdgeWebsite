import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import Icon from "@/components/Icon"
import { findBySlug } from "@/lib/payload"
import { formatEventDate, getEvents, mediaUrl, type SiteEvent, type SiteSpeaker } from "@/lib/site-content"

export const dynamicParams = false

export async function generateStaticParams() {
  const events = await getEvents(100)
  return events.map((event) => ({ slug: event.slug }))
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const result = await findBySlug("events", slug, { depth: 2 })
  if (!result) notFound()
  const event = result as unknown as SiteEvent
  const firstTicket = event.tickets[0]

  return (
    <main>
      <section className="relative min-h-[620px] overflow-hidden bg-[#071d2e] text-white">
        <Image alt={event.title} className="object-cover" fill priority sizes="100vw" src={mediaUrl(event.image, "/images/elevate-hero.png")} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,29,46,.97),rgba(7,29,46,.7)_55%,rgba(7,29,46,.25))]" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-end px-5 py-16 lg:px-8 lg:py-20">
          <div className="max-w-4xl">
            <span className="rounded-full bg-[#d6ba77] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#071d2e]">{event.eventType} · {event.format}</span>
            <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-6xl">{event.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">{event.summary}</p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm font-bold">
              <span className="flex gap-2"><Icon className="size-5 text-[#d6ba77]" name="calendar" />{formatEventDate(event.startDate)}</span>
              <span className="flex gap-2"><Icon className="size-5 text-[#d6ba77]" name="location" />{event.venue}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f5f7f6] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_380px] lg:px-8">
          <div className="space-y-12">
            <div><p className="eyebrow">Event overview</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[#071d2e]">An essential learning experience.</h2><p className="mt-5 max-w-3xl whitespace-pre-line leading-8 text-[#60717c]">{event.description}</p></div>
            <div>
              <h2 className="text-2xl font-semibold text-[#071d2e]">Topics we’ll cover</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{(event.topics ?? []).map(({ topic }) => <div className="flex gap-3 rounded-xl bg-white p-4 text-sm font-bold shadow-sm" key={topic}><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#edf5f4] text-[#07979a]"><Icon className="size-3.5" name="check" /></span>{topic}</div>)}</div>
            </div>
            {(event.agenda ?? []).length > 0 && <div><h2 className="text-2xl font-semibold text-[#071d2e]">Programme</h2><div className="mt-6 divide-y divide-[#102d3d]/10 rounded-2xl bg-white px-6">{event.agenda?.map((item) => <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]" key={`${item.time}-${item.item}`}><strong className="text-sm text-[#07979a]">{item.time}</strong><span className="font-bold text-[#071d2e]">{item.item}</span></div>)}</div></div>}
            {(event.speakers ?? []).some((speaker) => typeof speaker === "object") && <div><h2 className="text-2xl font-semibold text-[#071d2e]">Meet the speakers</h2><div className="mt-6 grid gap-5 sm:grid-cols-2">{event.speakers?.filter((speaker): speaker is SiteSpeaker => typeof speaker === "object").map((speaker) => <article className="panel p-6" key={speaker.id}><div className="flex items-center gap-4"><div className="relative size-16 overflow-hidden rounded-full bg-[#edf5f4]"><Image alt={speaker.name} className="object-cover" fill sizes="64px" src={mediaUrl(speaker.photo, "/images/leadership-workshop.png")} /></div><div><h3 className="font-extrabold text-[#071d2e]">{speaker.name}</h3><p className="text-xs text-[#60717c]">{speaker.designation}</p></div></div><p className="mt-5 text-sm leading-6 text-[#60717c]">{speaker.biography}</p></article>)}</div></div>}
            <div><h2 className="text-2xl font-semibold text-[#071d2e]">Frequently asked questions</h2><div className="mt-6 space-y-3">{["Can my organisation make a group booking?", "What is the cancellation policy?", "Will I receive proof of attendance?"].map((question) => <details className="rounded-xl bg-white p-5 shadow-sm" key={question}><summary className="cursor-pointer list-none font-bold text-[#071d2e]">{question}</summary><p className="mt-3 text-sm leading-6 text-[#60717c]">Yes. Please contact our team for event-specific arrangements, documentation and booking support.</p></details>)}</div></div>
          </div>
          <aside>
            <div className="panel sticky top-28 overflow-hidden">
              <div className="bg-[#071d2e] p-7 text-white"><p className="text-xs uppercase tracking-widest text-white/50">Secure your place</p><p className="mt-2 text-3xl font-semibold">From R {firstTicket?.price.toLocaleString("en-ZA")}</p><p className="mt-2 text-xs text-white/55">Prices in ZAR. VAT details to be confirmed.</p></div>
              <div className="p-7">
                <div className="space-y-4 text-sm"><p className="flex gap-3"><Icon className="size-5 text-[#07979a]" name="calendar" /><span><strong className="block">Date</strong>{formatEventDate(event.startDate)}</span></p><p className="flex gap-3"><Icon className="size-5 text-[#07979a]" name="location" /><span><strong className="block">Venue</strong>{event.venue}</span></p><p className="flex gap-3"><Icon className="size-5 text-[#07979a]" name="users" /><span><strong className="block">Availability</strong>{firstTicket?.availableSeats ?? 0} seats in first category</span></p></div>
                <Link className="btn-primary mt-7 w-full" href={`/booking?event=${event.slug}`}>Book your seat <Icon className="size-4" name="arrow" /></Link>
                <a className="mt-3 flex items-center justify-center gap-2 text-xs font-extrabold text-[#07979a]" href="https://wa.me/?text=Hello%20Elevate%20Edge.%20I%20have%20a%20question%20about%20an%20upcoming%20event."><Icon className="size-4" name="whatsapp" />Ask on WhatsApp</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
