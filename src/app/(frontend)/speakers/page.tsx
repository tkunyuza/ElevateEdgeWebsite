import Image from "next/image"
import Link from "next/link"
import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"
import { getSpeakers, mediaUrl } from "@/lib/site-content"

export const dynamic = "force-static"

export default async function SpeakersPage() {
  const speakers = await getSpeakers()
  return (
    <main>
      <PageHero eyebrow="Topics & speakers" title="Insight led by people who know the work." copy="Meet Elevate Edge facilitators and guest experts who bring credibility, perspective and practical experience to every stage and training room." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {speakers.length ? <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{speakers.map((speaker) => <article className="panel group overflow-hidden" key={speaker.id}><div className="relative min-h-80 overflow-hidden bg-[#edf5f4]"><Image alt={speaker.name} className="object-cover transition duration-700 group-hover:scale-105" fill sizes="(max-width: 768px) 100vw, 33vw" src={mediaUrl(speaker.photo, "/images/leadership-workshop.png")} /></div><div className="p-7"><p className="eyebrow">{speaker.designation}</p><h2 className="mt-3 text-2xl font-semibold text-[#071d2e]">{speaker.name}</h2><p className="mt-4 line-clamp-4 text-sm leading-7 text-[#60717c]">{speaker.biography}</p><div className="mt-5 flex flex-wrap gap-2">{(speaker.expertise ?? []).slice(0, 3).map(({ area }) => <span className="rounded-full bg-[#edf5f4] px-3 py-1.5 text-[10px] font-bold text-[#07979a]" key={area}>{area}</span>)}</div><Link className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#07979a]" href="/contact">Enquire about speaker <Icon className="size-4" name="arrow" /></Link></div></article>)}</div> : <div className="panel p-12 text-center"><h2 className="text-2xl font-bold">Speaker profiles are being prepared</h2><p className="mt-3 text-[#60717c]">Contact us to discuss a facilitator for your next event.</p></div>}
          <div className="mt-16 rounded-[2rem] bg-[#071d2e] p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between"><div><p className="eyebrow !text-[#d6ba77]">Share your expertise</p><h2 className="mt-4 text-3xl font-semibold">Become an Elevate Edge guest speaker.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">We welcome credible industry practitioners with insight that can strengthen South African workplaces.</p></div><Link className="btn-primary mt-7 !bg-white !text-[#071d2e] lg:mt-0" href="/contact">Apply to speak</Link></div>
        </div>
      </section>
    </main>
  )
}
