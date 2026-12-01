import Image from "next/image"
import Link from "next/link"
import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"
import { formatEventDate, getEvents, mediaUrl } from "@/lib/site-content"

export const dynamic = "force-static"

export default async function EventsPage() {
  const events = await getEvents()
  return (
    <main>
      <PageHero eyebrow="Seminars & conventions" title="Where expertise, ideas and opportunity meet." copy="Discover high-value seminars, conventions, workshops and online events designed for South African workplace leaders and professionals." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {["Upcoming", "Conventions", "Seminars", "Workshops", "Online", "Past events"].map((filter, index) => <span className={`rounded-full px-4 py-2 text-xs font-bold ${index === 0 ? "bg-[#071d2e] text-white" : "border border-[#102d3d]/15 text-[#60717c]"}`} key={filter}>{filter}</span>)}
          </div>
          {events.length ? (
            <div className="mt-10 grid gap-7 lg:grid-cols-2">
              {events.map((event) => (
                <article className="panel group overflow-hidden" key={event.id}>
                  <div className="relative min-h-72 overflow-hidden">
                    <Image alt={event.title} className="object-cover transition duration-700 group-hover:scale-105" fill sizes="(max-width: 1024px) 100vw, 50vw" src={mediaUrl(event.image, "/images/elevate-hero.png")} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071d2e]/60 to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#071d2e]">{event.eventType}</span>
                  </div>
                  <div className="p-7 sm:p-9">
                    <div className="flex flex-wrap gap-4 text-xs font-bold text-[#60717c]"><span className="flex gap-2"><Icon className="size-4 text-[#07979a]" name="calendar" />{formatEventDate(event.startDate)}</span><span className="flex gap-2"><Icon className="size-4 text-[#07979a]" name="location" />{event.venue}</span></div>
                    <h2 className="mt-5 text-2xl font-semibold tracking-[-.035em] text-[#071d2e] sm:text-3xl">{event.title}</h2>
                    <p className="mt-4 text-sm leading-7 text-[#60717c]">{event.summary}</p>
                    <div className="mt-7 flex items-center justify-between border-t border-[#102d3d]/10 pt-6">
                      <span><small className="block text-[10px] uppercase tracking-wider text-[#60717c]">From</small><strong className="text-xl text-[#071d2e]">R {Math.min(...event.tickets.map((ticket) => ticket.price)).toLocaleString("en-ZA")}</strong></span>
                      <Link className="btn-primary !px-5 !py-3" href={`/events/${event.slug}`}>Event details <Icon className="size-4" name="arrow" /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : <div className="panel mt-10 p-12 text-center"><h2 className="text-2xl font-bold">New dates are being finalised</h2><p className="mt-3 text-[#60717c]">Join our mailing list or contact the team for corporate bookings.</p></div>}
        </div>
      </section>
    </main>
  )
}
